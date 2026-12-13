import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { sendQuoteNotification } from "@/lib/email";
import { checkQuoteRateLimit } from "@/lib/rate-limit";
import {
  quoteSchema,
  sanitizeText,
  validateAttachments,
  type AttachmentMeta,
} from "@/lib/validations/quote";

export const runtime = "nodejs";

function createReference() {
  const date = new Date();
  const y = date.getFullYear().toString().slice(-2);
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const rand = Math.floor(Math.random() * 9000 + 1000);
  return `CE-${y}${m}${d}-${rand}`;
}

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  // The form posts with fetch and this header. A plain browser submit (before the page's
  // script has loaded) gets a redirect back to the contact page instead of raw JSON.
  const viaScript = request.headers.get("x-compass-fetch") === "1";
  const respond = (body: { ok: boolean } & Record<string, unknown>, init?: { status: number }) =>
    viaScript
      ? NextResponse.json(body, init)
      : NextResponse.redirect(
          new URL(`/epikoinonia?apostoli=${body.ok ? "ok" : "sfalma"}`, request.url),
          303,
        );

  try {
    // A storage outage must not lock visitors out, so the limiter fails open.
    const rate = await checkQuoteRateLimit(clientIp(request)).catch((limitError: unknown) => {
      console.error("quote_rate_limit_error", limitError instanceof Error ? limitError.message : "unknown");
      return { allowed: true, remaining: 0 };
    });
    if (!rate.allowed) {
      return respond(
        {
          ok: false,
          error:
            "Έχετε υποβάλει πολλά αιτήματα. Δοκιμάστε ξανά σε λίγα λεπτά.",
        },
        { status: 429 },
      );
    }

    const formData = await request.formData();
    const honeypot = String(formData.get("website") ?? "");
    if (honeypot) {
      return respond({
        ok: true,
        reference: createReference(),
      });
    }

    const raw = {
      customerName: String(formData.get("customerName") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      email: String(formData.get("email") ?? ""),
      projectLocation: String(formData.get("projectLocation") ?? ""),
      serviceCategory: String(formData.get("serviceCategory") ?? ""),
      projectStage: String(formData.get("projectStage") ?? ""),
      description: String(formData.get("description") ?? ""),
      budget: String(formData.get("budget") ?? ""),
      privacyConsent: formData.get("privacyConsent") === "true" ? true : false,
      website: honeypot,
    };

    const parsed = quoteSchema.safeParse(raw);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      return respond(
        {
          ok: false,
          error: "Ελέγξτε τα πεδία της φόρμας.",
          fieldErrors,
        },
        { status: 400 },
      );
    }

    const files = formData
      .getAll("attachments")
      .filter((f): f is File => f instanceof File && f.size > 0);

    const attachmentResult = validateAttachments(files);
    if (!attachmentResult.ok) {
      return respond(
        {
          ok: false,
          error: attachmentResult.error,
          fieldErrors: { attachments: attachmentResult.error },
        },
        { status: 400 },
      );
    }

    const attachments: AttachmentMeta[] = attachmentResult.attachments;
    const id = randomUUID();
    const reference = createReference();
    const createdAt = new Date().toISOString();
    const data = parsed.data;
    const descriptionWithStage = data.projectStage
      ? `Στάδιο έργου: ${sanitizeText(data.projectStage)}\n\n${sanitizeText(data.description)}`
      : sanitizeText(data.description);

    // Storage must not block the notification: the email is the primary channel.
    let stored = true;
    try {
      await sql(
        `INSERT INTO quotation_requests (
          id, reference, customer_name, email, phone, service_category,
          project_location, description, budget, attachments, privacy_consent,
          status, email_status, created_at, updated_at
        ) VALUES (
          $1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,$11,'NEW','PENDING',$12,$12
        )`,
        [
          id,
          reference,
          sanitizeText(data.customerName),
          sanitizeText(data.email.toLowerCase()),
          sanitizeText(data.phone),
          data.serviceCategory,
          sanitizeText(data.projectLocation),
          descriptionWithStage,
          data.budget ? sanitizeText(data.budget) : null,
          JSON.stringify(attachments),
          true,
          createdAt,
        ],
      );
    } catch (dbError) {
      stored = false;
      console.error("quote_store_error", dbError instanceof Error ? dbError.message : "unknown");
    }

    const emailResult = await sendQuoteNotification({
      reference,
      customerName: data.customerName,
      email: data.email,
      phone: data.phone,
      serviceCategory: data.serviceCategory,
      projectLocation: data.projectLocation,
      projectStage: data.projectStage || null,
      description: sanitizeText(data.description),
      budget: data.budget || null,
      attachments,
      createdAt,
    });

    if (!stored) {
      // Nothing to update.
    } else if (emailResult.status === "SENT") {
      await sql(
        `UPDATE quotation_requests SET email_status = 'SENT', updated_at = now() WHERE id = $1`,
        [id],
      );
    } else if (emailResult.status === "NOT_CONFIGURED") {
      await sql(
        `UPDATE quotation_requests SET email_status = 'NOT_CONFIGURED', updated_at = now() WHERE id = $1`,
        [id],
      );
    } else {
      await sql(
        `UPDATE quotation_requests SET email_status = 'FAILED', email_error = $2, updated_at = now() WHERE id = $1`,
        [id, emailResult.error.slice(0, 500)],
      );
    }

    return respond({
      ok: true,
      reference,
      emailStatus: emailResult.status,
    });
  } catch (error) {
    console.error("quote_submit_error", error instanceof Error ? error.message : "unknown");
    return respond(
      {
        ok: false,
        error: "Δεν ήταν δυνατή η καταχώρηση. Δοκιμάστε ξανά αργότερα.",
      },
      { status: 500 },
    );
  }
}
