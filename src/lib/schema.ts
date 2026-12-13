import { company, corporate } from "@/data/company";
import { services } from "@/data/services";

/** Structured data (schema.org) so search engines and AI assistants can read who we are without guessing. */

const ORG_ID = `${company.siteUrl}/#organization`;

export function organizationSchema() {
  const org: Record<string, unknown> = {
    "@type": "GeneralContractor",
    "@id": ORG_ID,
    name: company.name,
    legalName: corporate.legalName,
    alternateName: `${company.name} · ${corporate.descriptor}`,
    description: company.aboutShort,
    url: company.siteUrl,
    logo: `${company.siteUrl}/icon.png`,
    image: `${company.siteUrl}/icon.png`,
    foundingDate: "2026-12-04",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Χαϊδάρι",
      addressRegion: "Αττική",
      addressCountry: "GR",
    },
    areaServed: { "@type": "AdministrativeArea", name: "Αττική" },
    knowsAbout: [
      "Κατασκευή κατοικιών",
      "Κατασκευή πολυκατοικιών",
      "Ανακαινίσεις",
      "Αντιπαροχή",
      "Αξιοποίηση οικοπέδων",
      "Αγοραπωλησία ακινήτων",
      "Μίσθωση και διαχείριση ακινήτων",
    ],
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        url: `${company.siteUrl}${service.href}`,
      },
    })),
  };
  if (company.email) org.email = company.email;
  if (company.phone) org.telephone = company.phone;
  return org;
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${company.siteUrl}/#website`,
    url: company.siteUrl,
    name: company.name,
    inLanguage: "el-GR",
    publisher: { "@id": ORG_ID },
  };
}

export function faqSchema(items: readonly { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function serviceSchema(service: (typeof services)[number]) {
  return {
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.heroDescription,
    url: `${company.siteUrl}${service.href}`,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "AdministrativeArea", name: "Αττική" },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${company.siteUrl}${item.path}`,
    })),
  };
}

export function graph(...nodes: Record<string, unknown>[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
