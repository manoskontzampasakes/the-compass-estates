import { company, corporate } from "@/data/company";
import { homeFaqs } from "@/data/faq";
import { journal } from "@/data/journal";
import { services } from "@/data/services";

export const dynamic = "force-static";

/** Plain-text summary for AI assistants (llms.txt convention). Built from the same data as the site. */
export function GET() {
  const url = company.siteUrl;
  const lines = [
    `# ${company.name}`,
    "",
    `> ${company.aboutShort}`,
    "",
    "## Βασικά στοιχεία",
    `- Επωνυμία: ${corporate.legalName}`,
    `- Διακριτικός τίτλος: ${company.name} · ${corporate.descriptor}`,
    `- Έδρα: ${corporate.seat}`,
    "- Ίδρυση: 4 Δεκεμβρίου 2026",
    "- Περιοχή δραστηριότητας: Αττική",
    `- Αντικείμενο: ${corporate.activity}`,
    "",
    "## Υπηρεσίες",
    ...services.map((s) => `- [${s.title}](${url}${s.href}): ${s.summary}`),
    "",
    "## Σελίδες",
    `- [Η Εταιρεία](${url}/etaireia)`,
    `- [Η Διαδικασία](${url}/diadikasia)`,
    `- [Τύποι έργων](${url}/erga)`,
    `- [Επικοινωνία](${url}/epikoinonia)`,
    "",
    "## Οδηγοί",
    ...journal.map((a) => `- [${a.title}](${url}/journal/${a.slug}): ${a.excerpt}`),
    "",
    "## Συχνές ερωτήσεις",
    ...homeFaqs.flatMap((f) => [`### ${f.question}`, f.answer, ""]),
  ];
  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
