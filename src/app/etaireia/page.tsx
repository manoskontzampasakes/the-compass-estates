import Image from "next/image";
import Link from "next/link";
import { Award, Handshake, Wrench } from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeatureIconRow } from "@/components/sections/FeatureIconRow";
import { ApproachSteps } from "@/components/sections/ApproachSteps";
import { CTASection } from "@/components/sections/CTASection";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Η Εταιρεία",
  description:
    "Γνωρίστε τη The Compass Estates, ανακαινίσεις και συναφείς κατασκευαστικές εργασίες με προσοχή στη λεπτομέρεια.",
  path: "/etaireia",
});

export default function AboutPage() {
  return (
    <>
      <HeroSection
        compact
        eyebrow="Η Εταιρεία"
        title="Η The Compass Estates"
        description="Ασχολούμαστε κυρίως με ανακαινίσεις χώρων, καλύπτοντας και τις εργασίες που χρειάζονται για να ολοκληρωθεί κάθε παρέμβαση."
        image="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=80"
        imageAlt="Εργασίες ανακαίνισης, ενδεικτική εικόνα"
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Η Εταιρεία" },
        ]}
      />

      <section className="bg-white section-pad">
        <div className="container-site">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal direction="up">
              <Image
                src={company.logoSrc}
                alt={company.name}
                width={240}
                height={62}
                className="mb-6 h-11 w-auto object-contain"
              />
              <div className="hairline mb-5" />
              <h2 className="text-[clamp(1.55rem,4vw,2.35rem)] font-semibold tracking-[-0.02em] text-charcoal">
                Ανακαινίσεις με μέτρο και προσοχή
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                {company.aboutShort}
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                {company.philosophy}
              </p>
              <Button asChild className="mt-8">
                <Link href="/epikoinonia">Επικοινωνήστε μαζί μας</Link>
              </Button>
            </Reveal>
            <Reveal delay={100} direction="up">
              <div className="relative aspect-[4/5] overflow-hidden rounded-card shadow-card sm:aspect-[5/4] lg:aspect-[4/5]">
                <Image
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
                  alt="Σύγχρονη αρχιτεκτονική, ενδεικτική εικόνα"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FeatureIconRow
        items={[
          {
            title: "Ποιότητα σε κάθε έργο",
            description: "Προσεκτική εκτέλεση και σεβασμός στις λεπτομέρειες.",
            icon: Award,
          },
          {
            title: "Συνέπεια & Εμπιστοσύνη",
            description: "Σαφής ενημέρωση και οργανωμένη συνεργασία.",
            icon: Handshake,
          },
          {
            title: "Προσαρμοσμένες λύσεις",
            description: "Η προσέγγιση προσαρμόζεται στις ανάγκες κάθε χώρου.",
            icon: Wrench,
          },
        ]}
      />

      <ApproachSteps />
      <CTASection />
    </>
  );
}
