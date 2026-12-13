import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Toaster } from "sonner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CompassBackdrop } from "@/components/compass/CompassBackdrop";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { company } from "@/data/company";
import { JsonLd } from "@/components/shared/JsonLd";
import { graph, organizationSchema, websiteSchema } from "@/lib/schema";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "greek"],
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
  return (
    <html lang="el" className={manrope.variable}>
      <body className="bg-night-900 font-sans text-mist antialiased">
        <JsonLd data={graph(organizationSchema(), websiteSchema())} />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:bg-night-950 focus:px-4 focus:py-2"
        >
          Μετάβαση στο περιεχόμενο
        </a>
        <CompassBackdrop />
        <ScrollReveal />
        <Navbar />
        <main id="content">{children}</main>
        <Footer />
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
