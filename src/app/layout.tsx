import type { Metadata } from "next";
import { EB_Garamond, Manrope } from "next/font/google";
import { Toaster } from "sonner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CompassBackdrop } from "@/components/compass/CompassBackdrop";
import { company } from "@/data/company";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "greek"],
  display: "swap",
});

const display = EB_Garamond({
  variable: "--font-display",
  subsets: ["latin", "greek"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: {
    default: company.name,
    template: `%s | ${company.name}`,
  },
  description: company.aboutShort,
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "el_GR",
    siteName: company.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    description: company.aboutShort,
    url: company.siteUrl,
  };
  if (company.email) jsonLd.email = company.email;
  if (company.phone) jsonLd.telephone = company.phone;
  if (company.address) {
    jsonLd.address = {
      "@type": "PostalAddress",
      streetAddress: company.address,
    };
  }

  return (
    <html lang="el" className={`${manrope.variable} ${display.variable}`}>
      <body className="bg-night-900 font-sans text-mist antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:bg-night-950 focus:px-4 focus:py-2"
        >
          Μετάβαση στο περιεχόμενο
        </a>
        <CompassBackdrop />
        <Navbar />
        <main id="content">{children}</main>
        <Footer />
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
