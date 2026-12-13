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
  return `<div style="width:0;height:0;border-left:10px solid transparent;border-right:10px solid transparent;border-bottom:17px solid ${C.gold};display:inline-block;vertical-align:middle;line-height:0;font-size:0;"></div>`;
}

const label = (text: string) =>
  `<div style="font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:${C.gold};font-weight:600;">${escapeHtml(text)}</div>`;

function shell(opts: { preheader: string; title: string; content: string; footerNote: string }) {
  return `<!DOCTYPE html>
<html lang="el" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="color-scheme" content="dark" />
<meta name="supported-color-schemes" content="dark" />
<title>${escapeHtml(opts.title)}</title>
</head>
<body style="margin:0;padding:0;background:${C.page};font-family:${FONT};color:${C.text};-webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">${escapeHtml(opts.preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.page};">
    <tr><td align="center" style="padding:32px 12px 40px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">
        <tr>
          <td style="padding:0 6px 20px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
              <td style="padding-right:12px;line-height:0;">${compassMark()}</td>
              <td style="font-size:13px;letter-spacing:0.24em;color:${C.text};font-weight:600;line-height:1.3;">THE COMPASS ESTATES<br /><span style="font-size:10px;letter-spacing:0.22em;color:${C.muted};font-weight:400;">CONSTRUCTIONS &amp; DEVELOPMENTS</span></td>
            </tr></table>
          </td>
        </tr>
        <tr>
          <td style="background:${C.card};border:1px solid ${C.line};border-top:3px solid ${C.gold};border-radius:2px;">
            ${opts.content}
          </td>
        </tr>
        <tr>
          <td style="padding:22px 6px 0;font-size:12px;line-height:1.7;color:${C.muted};">
            ${opts.footerNote}<br />
            ${escapeHtml(corporate.legalName)} · Έδρα: ${escapeHtml(corporate.seat)}${company.phone && !company.phone.startsWith("[") ? ` · Τηλ. ${escapeHtml(company.phone)}` : ""}
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

/** One labelled tile in the two-column project grid. Background sits on the cell so paired tiles share a height. */
function tile(title: string, value: string) {
  return `<td width="48%" valign="top" style="background:${C.panel};border:1px solid ${C.line};padding:14px 16px;">
      <div style="font-size:11px;letter-spacing:0.08em;color:${C.muted};">${escapeHtml(title)}</div>
      <div style="margin-top:6px;font-size:15px;line-height:1.45;color:${C.text};">${escapeHtml(value)}</div>
  </td>`;
}

function tileGrid(items: [string, string | null | undefined][]) {
  const filled = items.filter((item): item is [string, string] => Boolean(item[1]));
  const rows: string[] = [];
  for (let i = 0; i < filled.length; i += 2) {
    const a = filled[i];
    const b = filled[i + 1];
    if (i > 0) rows.push(`<tr><td colspan="3" style="height:12px;line-height:12px;font-size:0;">&nbsp;</td></tr>`);
    rows.push(
      `<tr>${tile(a[0], a[1])}<td width="4%" style="font-size:0;">&nbsp;</td>${b ? tile(b[0], b[1]) : `<td width="48%"></td>`}</tr>`,
    );
  }
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;">${rows.join("")}</table>`;
}

function contactRow(icon: string, title: string, valueHtml: string) {
  return `<tr>
    <td width="34" valign="top" style="padding:12px 0;border-bottom:1px solid ${C.line};font-size:15px;color:${C.gold};">${icon}</td>
    <td valign="top" style="padding:12px 0;border-bottom:1px solid ${C.line};">
      <div style="font-size:11px;letter-spacing:0.08em;color:${C.muted};">${escapeHtml(title)}</div>
      <div style="margin-top:3px;font-size:15px;line-height:1.45;">${valueHtml}</div>
    </td>
  </tr>`;
}

export function buildBusinessEmail(payload: QuoteEmailPayload) {
  const service = labelFrom(projectTypeOptions, payload.serviceCategory) ?? "Γενικό αίτημα";
  const stage = labelFrom(projectStageOptions, payload.projectStage);
  const budget = labelFrom(budgetOptions, payload.budget);
  const phoneHref = payload.phone.replace(/[^\d+]/g, "");
  const received = formatDate(payload.createdAt);
  const replySubject = encodeURIComponent(`THE COMPASS ESTATES · ${service}`);
  const link = `color:${C.goldLight};text-decoration:none;`;

  const attachments =
    payload.attachments.length > 0
      ? `<tr><td style="padding:28px 32px 0;">
          ${label("Συνημμένα")}
          <p style="margin:10px 0 0;font-size:14px;line-height:1.7;color:${C.soft};">${payload.attachments
            .map((a) => `${escapeHtml(a.name)} <span style="color:${C.muted};">(${Math.max(1, Math.round(a.size / 1024))} KB)</span>`)
            .join("<br />")}</p>
        </td></tr>`
      : "";

  const content = `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr><td style="padding:30px 32px 0;">
        ${label("Νέο αίτημα από το site")}
        <h1 style="margin:14px 0 0;font-size:28px;line-height:1.2;font-weight:300;color:${C.text};">${escapeHtml(payload.customerName)}</h1>
        <p style="margin:8px 0 0;font-size:15px;line-height:1.6;color:${C.soft};">${escapeHtml(service)} · ${escapeHtml(payload.projectLocation)}</p>
      </td></tr>

      <tr><td style="padding:22px 32px 0;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
          <td style="padding:0 10px 10px 0;">
            <a href="mailto:${escapeHtml(payload.email)}?subject=${replySubject}" style="display:inline-block;background:${C.gold};color:${C.page};font-size:14px;font-weight:600;text-decoration:none;padding:13px 22px;">Απάντηση με email</a>
          </td>
          <td style="padding:0 0 10px;">
            <a href="tel:${escapeHtml(phoneHref)}" style="display:inline-block;border:1px solid ${C.gold};color:${C.goldLight};font-size:14px;font-weight:600;text-decoration:none;padding:12px 22px;">Κλήση</a>
          </td>
        </tr></table>
      </td></tr>

      <tr><td style="padding:22px 32px 0;">
        ${label("Στοιχεία επικοινωνίας")}
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:8px;border-collapse:collapse;">
          ${contactRow("&#9993;", "Email", `<a href="mailto:${escapeHtml(payload.email)}" style="${link}">${escapeHtml(payload.email)}</a>`)}
          ${contactRow("&#9742;", "Τηλέφωνο", `<a href="tel:${escapeHtml(phoneHref)}" style="${link}">${escapeHtml(payload.phone)}</a>`)}
        </table>
      </td></tr>

      <tr><td style="padding:28px 32px 0;">
        ${label("Το έργο")}
        <div style="margin-top:10px;">
          ${tileGrid([
            ["Θέμα", service],
            ["Περιοχή", payload.projectLocation],
            ["Στάδιο", stage],
            ["Προϋπολογισμός", budget],
          ])}
        </div>
      </td></tr>

      <tr><td style="padding:28px 32px 0;">
        ${label("Περιγραφή αιτήματος")}
        <div style="margin-top:12px;padding:18px 20px;background:${C.panel};border-left:3px solid ${C.gold};font-size:15px;line-height:1.75;color:${C.text};white-space:pre-wrap;">${escapeHtml(tidy(payload.description))}</div>
      </td></tr>
      ${attachments}

      <tr><td style="padding:30px 32px 30px;">
        <div style="border-top:1px solid ${C.line};padding-top:16px;font-size:13px;line-height:1.6;color:${C.muted};">
          Παραλήφθηκε: ${escapeHtml(received)}<br />Αν πατήσετε «Απάντηση» στο πρόγραμμα email σας, η απάντηση πηγαίνει απευθείας στον πελάτη.
        </div>
      </td></tr>
    </table>`;

  const html = shell({
    preheader: `${service} · ${payload.projectLocation} · ${payload.phone}`,
    title: `Νέο αίτημα: ${payload.customerName}`,
    content,
    footerNote: "Αυτόματη ειδοποίηση από τη φόρμα επικοινωνίας του site.",
  });

  const text = [
    "ΝΕΟ ΑΙΤΗΜΑ ΑΠΟ ΤΟ SITE",
    "",
    payload.customerName,
    `${service} · ${payload.projectLocation}`,
    "",
    `Email: ${payload.email}`,
    `Τηλέφωνο: ${payload.phone}`,
    stage ? `Στάδιο: ${stage}` : null,
    budget ? `Προϋπολογισμός: ${budget}` : null,
    "",
    "Περιγραφή:",
    tidy(payload.description),
    "",
    `Παραλήφθηκε: ${received}`,
  ]
    .filter((line) => line !== null)
    .join("\n");

  return {
    html,
    text,
    subject: `Νέο αίτημα: ${service} · ${payload.customerName}`,
  };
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

    return { status: "SENT" };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown email error";
    return { status: "FAILED", error: message };
  }
}
