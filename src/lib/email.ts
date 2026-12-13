import { Resend } from "resend";
import { company, corporate } from "@/data/company";
import {
  budgetOptions,
  projectStageOptions,
  projectTypeOptions,
} from "@/data/contactOptions";
import type { AttachmentMeta } from "./validations/quote";

export type QuoteEmailPayload = {
  reference: string;
  customerName: string;
  email: string;
  phone: string;
  serviceCategory: string;
  projectStage?: string | null;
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

/* Brand palette, mirrored from tailwind.config.ts. */
const C = {
  page: "#0A0F15",
  card: "#121A23",
  panel: "#16202B",
  line: "#2A3847",
  gold: "#C9A675",
  goldLight: "#E2C89F",
  text: "#ECE7DE",
  soft: "#B9B4AB",
  muted: "#8A8F96",
};

const FONT =
  "'Manrope','Segoe UI',-apple-system,BlinkMacSystemFont,Helvetica,Arial,sans-serif";

/** Readable copy: no double hyphens or dashes; number ranges read "έως". */
function tidy(value: string) {
  return value
    .replace(/(\d\s*€?)\s*(?:--+|—|–)\s*(?=\d)/g, "$1 έως ")
    .replace(/\s*(?:--+|—|–)\s*/g, ", ")
    .replace(/\s+,/g, ",")
    .trim();
}

function labelFrom(
  options: readonly { value: string; label: string }[],
  value: string | null | undefined,
) {
  if (!value) return null;
  return tidy(options.find((o) => o.value === value)?.label ?? value);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("el-GR", {
    timeZone: "Europe/Athens",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Small gold triangle echoing the logo, drawn with borders so every client renders it. */
function compassMark() {
  return `<div style="width:0;height:0;border-left:11px solid transparent;border-right:11px solid transparent;border-bottom:19px solid ${C.gold};display:inline-block;vertical-align:middle;"></div>`;
}

function shell(opts: { preheader: string; eyebrow: string; title: string; body: string }) {
  return `<!DOCTYPE html>
<html lang="el">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="color-scheme" content="dark light" />
<meta name="supported-color-schemes" content="dark light" />
<title>${escapeHtml(opts.title)}</title>
</head>
<body style="margin:0;padding:0;background:${C.page};font-family:${FONT};color:${C.text};-webkit-font-smoothing:antialiased;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(opts.preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.page};padding:40px 14px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;">
        <tr>
          <td style="padding:0 4px 22px;">
            <table role="presentation" cellpadding="0" cellspacing="0"><tr>
              <td style="padding-right:12px;">${compassMark()}</td>
              <td style="font-size:13px;letter-spacing:0.22em;color:${C.text};font-weight:600;">THE COMPASS ESTATES</td>
            </tr></table>
          </td>
        </tr>
        <tr>
          <td style="background:${C.card};border:1px solid ${C.line};border-top:2px solid ${C.gold};">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="padding:34px 34px 8px;">
                  <div style="font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:${C.gold};">${escapeHtml(opts.eyebrow)}</div>
                  <h1 style="margin:12px 0 0;font-size:26px;line-height:1.25;font-weight:300;color:${C.text};">${escapeHtml(opts.title)}</h1>
                </td>
              </tr>
              ${opts.body}
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:22px 4px 0;font-size:12px;line-height:1.7;color:${C.muted};">
            ${escapeHtml(corporate.legalName)}<br />
            Έδρα: ${escapeHtml(corporate.seat)}${company.phone ? ` · Τηλ. ${escapeHtml(company.phone)}` : ""}
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function detailRows(rows: [string, string | null | undefined][]) {
  return rows
    .filter((row): row is [string, string] => Boolean(row[1]))
    .map(
      ([label, value]) => `
      <tr>
        <td style="padding:13px 0;border-bottom:1px solid ${C.line};font-size:12px;letter-spacing:0.06em;color:${C.muted};width:38%;vertical-align:top;">${escapeHtml(label)}</td>
        <td style="padding:13px 0;border-bottom:1px solid ${C.line};font-size:15px;line-height:1.5;color:${C.text};vertical-align:top;">${value}</td>
      </tr>`,
    )
    .join("");
}

function buildBusinessEmail(payload: QuoteEmailPayload) {
  const service = labelFrom(projectTypeOptions, payload.serviceCategory) ?? "Γενικό αίτημα";
  const stage = labelFrom(projectStageOptions, payload.projectStage);
  const budget = labelFrom(budgetOptions, payload.budget);
  const phoneHref = payload.phone.replace(/[^\d+]/g, "");

  const rows = detailRows([
    ["Ονοματεπώνυμο", escapeHtml(payload.customerName)],
    [
      "Email",
      `<a href="mailto:${escapeHtml(payload.email)}" style="color:${C.goldLight};text-decoration:none;">${escapeHtml(payload.email)}</a>`,
    ],
    [
      "Τηλέφωνο",
      `<a href="tel:${escapeHtml(phoneHref)}" style="color:${C.goldLight};text-decoration:none;">${escapeHtml(payload.phone)}</a>`,
    ],
    ["Θέμα", escapeHtml(service)],
    ["Στάδιο", stage ? escapeHtml(stage) : null],
    ["Περιοχή", escapeHtml(payload.projectLocation)],
    ["Προϋπολογισμός", budget ? escapeHtml(budget) : null],
    ["Ημερομηνία", escapeHtml(formatDate(payload.createdAt))],
  ]);

  const attachments =
    payload.attachments.length > 0
      ? `<tr><td style="padding:22px 34px 0;">
          <div style="font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:${C.gold};">Συνημμένα</div>
          <p style="margin:10px 0 0;font-size:14px;line-height:1.7;color:${C.soft};">${payload.attachments
            .map((a) => `${escapeHtml(a.name)} (${Math.max(1, Math.round(a.size / 1024))} KB)`)
            .join("<br />")}</p>
        </td></tr>`
      : "";

  const body = `
    <tr><td style="padding:14px 34px 0;font-size:15px;line-height:1.7;color:${C.soft};">
      Ένα νέο αίτημα ήρθε από τη φόρμα επικοινωνίας του site. Μπορείτε να απαντήσετε απευθείας σε αυτό το email.
    </td></tr>
    <tr><td style="padding:22px 34px 0;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border-top:1px solid ${C.line};">${rows}</table>
    </td></tr>
    <tr><td style="padding:26px 34px 0;">
      <div style="font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:${C.gold};">Περιγραφή</div>
      <div style="margin-top:12px;padding:18px 20px;background:${C.panel};border-left:2px solid ${C.gold};font-size:15px;line-height:1.75;color:${C.text};white-space:pre-wrap;">${escapeHtml(tidy(payload.description))}</div>
    </td></tr>
    ${attachments}
    <tr><td style="padding:30px 34px 34px;">
      <a href="mailto:${escapeHtml(payload.email)}?subject=${encodeURIComponent(`Το αίτημά σας ${payload.reference}`)}" style="display:inline-block;background:${C.gold};color:${C.page};font-size:14px;font-weight:600;text-decoration:none;padding:14px 26px;">Απάντηση στον πελάτη</a>
      <div style="margin-top:18px;font-size:12px;color:${C.muted};">Αριθμός αναφοράς: ${escapeHtml(payload.reference)}</div>
    </td></tr>`;

  const html = shell({
    preheader: `${payload.customerName}, ${service}, ${payload.projectLocation}`,
    eyebrow: `Νέο αίτημα · ${payload.reference}`,
    title: `${payload.customerName}: ${service}`,
    body,
  });

  const text = [
    `Νέο αίτημα ${payload.reference}`,
    "",
    `Ονοματεπώνυμο: ${payload.customerName}`,
    `Email: ${payload.email}`,
    `Τηλέφωνο: ${payload.phone}`,
    `Θέμα: ${service}`,
    stage ? `Στάδιο: ${stage}` : null,
    `Περιοχή: ${payload.projectLocation}`,
    budget ? `Προϋπολογισμός: ${budget}` : null,
    `Ημερομηνία: ${formatDate(payload.createdAt)}`,
    "",
    "Περιγραφή:",
    tidy(payload.description),
  ]
    .filter((line) => line !== null)
    .join("\n");

  return {
    html,
    text,
    subject: `Νέο αίτημα: ${service}, ${payload.customerName} (${payload.reference})`,
  };
}

function buildCustomerEmail(payload: QuoteEmailPayload) {
  const firstName = payload.customerName.trim().split(/\s+/)[0] || payload.customerName;
  const service = labelFrom(projectTypeOptions, payload.serviceCategory);

  const body = `
    <tr><td style="padding:18px 34px 0;font-size:15px;line-height:1.8;color:${C.soft};">
      <p style="margin:0 0 14px;">${escapeHtml(firstName)}, σας ευχαριστούμε που επικοινωνήσατε μαζί μας.</p>
      <p style="margin:0 0 14px;">Λάβαμε το αίτημά σας${service ? ` για «${escapeHtml(service)}»` : ""} και θα το εξετάσουμε προσεκτικά. Θα επικοινωνήσουμε μαζί σας στο τηλέφωνο ή στο email που μας δώσατε.</p>
      <p style="margin:0;">Αν θέλετε να προσθέσετε κάτι, όπως φωτογραφίες ή σχέδια, απαντήστε σε αυτό το email.</p>
    </td></tr>
    <tr><td style="padding:24px 34px 34px;">
      <div style="padding:16px 20px;background:${C.panel};border-left:2px solid ${C.gold};">
        <div style="font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:${C.gold};">Αριθμός αναφοράς</div>
        <div style="margin-top:6px;font-size:18px;letter-spacing:0.04em;color:${C.text};">${escapeHtml(payload.reference)}</div>
      </div>
      <p style="margin:24px 0 0;font-size:15px;line-height:1.7;color:${C.soft};">Με εκτίμηση,<br /><span style="color:${C.text};">${escapeHtml(company.name)}</span></p>
    </td></tr>`;

  const html = shell({
    preheader: `Λάβαμε το αίτημά σας ${payload.reference}.`,
    eyebrow: "Επιβεβαίωση αιτήματος",
    title: "Λάβαμε το αίτημά σας",
    body,
  });

  const text = [
    `${firstName}, σας ευχαριστούμε που επικοινωνήσατε μαζί μας.`,
    "",
    `Λάβαμε το αίτημά σας${service ? ` για «${service}»` : ""} και θα επικοινωνήσουμε μαζί σας στο τηλέφωνο ή στο email που μας δώσατε.`,
    "",
    `Αριθμός αναφοράς: ${payload.reference}`,
    "",
    "Με εκτίμηση,",
    company.name,
  ].join("\n");

  return { html, text, subject: `Λάβαμε το αίτημά σας (${payload.reference})` };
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
    const business = buildBusinessEmail(payload);

    const sent = await resend.emails.send({
      from,
      to,
      replyTo: payload.email,
      subject: business.subject,
      html: business.html,
      text: business.text,
    });

    if (sent.error) {
      return { status: "FAILED", error: sent.error.message };
    }

    // Confirmation to the visitor. Its failure must not hide a delivered notification.
    const customer = buildCustomerEmail(payload);
    const confirmation = await resend.emails.send({
      from,
      to: payload.email,
      replyTo: to,
      subject: customer.subject,
      html: customer.html,
      text: customer.text,
    });
    if (confirmation.error) {
      console.warn("quote_confirmation_failed", confirmation.error.message);
    }

    return { status: "SENT" };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown email error";
    return { status: "FAILED", error: message };
  }
}
