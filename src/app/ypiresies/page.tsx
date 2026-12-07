import Link from "next/link";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { CTASection } from "@/components/sections/CTASection";
import { Reveal } from "@/components/shared/Reveal";
import { homeServices } from "@/data/services";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Υπηρεσίες",
  description:
    "Ανακαινίσεις και συναφείς εργασίες: εσωτερικές διαμορφώσεις, όψεις, χρωματισμοί, επενδύσεις και εγκαταστάσεις.",
  path: "/ypiresies",
});

export default function ServicesPage() {
  return (
    <>
      <HeroSection
        compact
        eyebrow="Υπηρεσίες"
        title="Οι Υπηρεσίες μας"
        description="Κυρίως ανακαινίσεις, και οι εργασίες που συνήθως χρειάζονται για να ολοκληρωθεί κάθε παρέμβαση."
        image="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=80"
        imageAlt="Εργασίες ανακαίνισης, ενδεικτική εικόνα"
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Υπηρεσίες" },
        ]}
      />

      <section className="bg-white section-pad">
        <div className="container-site">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {homeServices.map((service, i) => (
              <Reveal key={service.slug} delay={i * 50} direction="up">
                <ServiceCard service={service} className="min-h-[280px]" />
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-muted">
            Δεν βρίσκετε αυτό που χρειάζεστε;{" "}
            <Link
              href="/epikoinonia"
              className="font-semibold text-brand hover:underline"
            >
              Επικοινωνήστε μαζί μας
            </Link>
          </p>
        </div>
      </section>

      <CTASection />
    </>
  );
}
