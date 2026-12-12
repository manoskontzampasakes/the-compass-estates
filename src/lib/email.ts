import { Resend } from "resend";
import { company } from "@/data/company";
import { services } from "@/data/services";
import type { AttachmentMeta } from "./validations/quote";

export type QuoteEmailPayload = {
  reference: string;
  customerName: string;
  email: string;
  phone: string;
  serviceCategory: string;
  projectLocation: string;
  description: string;
  budget?: string | null;
  attachments: AttachmentMeta[];
  createdAt: string;
};

export type EmailSendResult =
  | { status: "SENT" }
  | { status: "NOT_CONFIGURED" }
  | { status: "FAILED"; error: string };

function serviceLabel(slug: string) {
  return services.find((s) => s.slug === slug)?.title ?? slug;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildBusinessEmailHtml(payload: QuoteEmailPayload) {
  const rows = [
    ["Αναφορά", payload.reference],
    ["Ονοματεπώνυμο", payload.customerName],
    ["Email", payload.email],
    ["Τηλέφωνο", payload.phone],
    ["Είδος εργασίας", serviceLabel(payload.serviceCategory)],
    ["Περιοχή έργου", payload.projectLocation],
    ["Προϋπολογισμός", payload.budget || "-"],
    ["Ημερομηνία", new Date(payload.createdAt).toLocaleString("el-GR")],
  ];

  const attachmentList =
    payload.attachments.length > 0
      ? payload.attachments
          .map(
            (a) =>
              `<li>${escapeHtml(a.name)} (${escapeHtml(a.type)}, ${Math.round(a.size / 1024)} KB)</li>`,
          )
          .join("")
      : "<li>Κανένα</li>";

  return `<!DOCTYPE html>
<html lang="el">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:0;background:#F7F7F5;font-family:Arial,Helvetica,sans-serif;color:#171A1F;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F7F5;padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="100%" style="max-width:640px;background:#ffffff;border:1px solid #e8e8e4;border-radius:12px;overflow:hidden;">
        <tr>
          <td style="background:#171A1F;padding:28px 32px;">
            <div style="color:#A58B68;font-size:12px;letter-spacing:0.16em;text-transform:uppercase;margin-bottom:8px;">The Compass Estates</div>
            <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:700;">Νέο αίτημα προσφοράς</h1>
          </td>
        </tr>
        <tr>
          <td style="padding:28px 32px;">
            <p style="margin:0 0 20px;color:#8B9098;font-size:14px;">Λάβατε νέο αίτημα μέσω της ιστοσελίδας.</p>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
              ${rows
                .map(
                  ([label, value]) => `
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #efefe9;color:#8B9098;font-size:13px;width:40%;">${escapeHtml(label)}</td>
                  <td style="padding:10px 0;border-bottom:1px solid #efefe9;color:#171A1F;font-size:14px;font-weight:600;">${escapeHtml(String(value))}</td>
                </tr>`,
                )
                .join("")}
            </table>
            <h2 style="margin:28px 0 10px;font-size:16px;color:#171A1F;">Περιγραφή έργου</h2>
            <p style="margin:0;white-space:pre-wrap;line-height:1.6;color:#252A30;font-size:14px;">${escapeHtml(payload.description)}</p>
            <h2 style="margin:28px 0 10px;font-size:16px;color:#171A1F;">Συνημμένα</h2>
            <ul style="margin:0;padding-left:18px;color:#252A30;font-size:14px;">${attachmentList}</ul>
          </td>
        </tr>
        <tr>
          <td style="background:#252A30;padding:18px 32px;color:#8B9098;font-size:12px;">
            Αυτόματη ειδοποίηση από ${escapeHtml(company.name)}
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function buildCustomerConfirmationHtml(payload: QuoteEmailPayload) {
  return `<!DOCTYPE html>
<html lang="el">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:0;background:#F7F7F5;font-family:Arial,Helvetica,sans-serif;color:#171A1F;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="100%" style="max-width:640px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e8e8e4;">
        <tr>
          <td style="background:#171A1F;padding:28px 32px;">
            <div style="color:#A58B68;font-size:12px;letter-spacing:0.16em;text-transform:uppercase;">The Compass Estates</div>
            <h1 style="margin:12px 0 0;color:#ffffff;font-size:22px;">Λάβαμε το αίτημά σας</h1>
          </td>
        </tr>
        <tr>
          <td style="padding:28px 32px;line-height:1.7;font-size:15px;color:#252A30;">
            <p style="margin-top:0;">Αγαπητέ/ή ${escapeHtml(payload.customerName)},</p>
            <p>Ευχαριστούμε για το ενδιαφέρον σας. Το αίτημα προσφοράς καταχωρήθηκε με αριθμό αναφοράς <strong style="color:#A58B68;">${escapeHtml(payload.reference)}</strong>.</p>
            <p>Θα επικοινωνήσουμε μαζί σας το συντομότερο δυνατό.</p>
            <p style="margin-bottom:0;">Με εκτίμηση,<br/>${escapeHtml(company.name)}<br/>${company.phone ? escapeHtml(company.phone) : ""}</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export async function sendQuoteNotification(
  payload: QuoteEmailPayload,
): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.COMPASS_EMAIL?.trim();
  const from = process.env.EMAIL_FROM?.trim();

  if (!apiKey || !to || !from) {
    return { status: "NOT_CONFIGURED" };
  }

  try {
    const resend = new Resend(apiKey);
    const subject = `[The Compass Estates] Νέο αίτημα προσφοράς, ${payload.reference}`;

    const business = await resend.emails.send({
      from,
      to,
      replyTo: payload.email,
      subject,
      html: buildBusinessEmailHtml(payload),
    });

    if (business.error) {
      return { status: "FAILED", error: business.error.message };
    }

    await resend.emails.send({
      from,
      to: payload.email,
      subject: `[The Compass Estates] Επιβεβαίωση αιτήματος, ${payload.reference}`,
      html: buildCustomerConfirmationHtml(payload),
    });

    return { status: "SENT" };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown email error";
    return { status: "FAILED", error: message };
  }
}
