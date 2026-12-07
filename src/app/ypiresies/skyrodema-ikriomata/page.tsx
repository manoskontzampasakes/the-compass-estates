import Image from "next/image";
import Link from "next/link";
import { SplitServiceHero } from "@/components/sections/SplitServiceHero";
import { CTASection } from "@/components/sections/CTASection";
import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";
import { getServiceBySlug } from "@/data/services";
import { createMetadata } from "@/lib/seo";

const concrete = getServiceBySlug("skyrodemata")!;
const scaffolding = getServiceBySlug("ikriomata")!;

export const metadata = createMetadata({
  title: "Σκυροδέματα & Ικριώματα | The Compass Estates",
  description:
    "Εργασίες σκυροδέματος και ικριωμάτων όπου απαιτούνται σε ανακαινίσεις. Ζητήστε προσφορά.",
  path: "/ypiresies/skyrodema-ikriomata",
});

export default function ConcreteScaffoldingPage() {
  return (
    <>
      <SplitServiceHero
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Υπηρεσίες", href: "/ypiresies" },
          { label: "Σκυροδέματα & Ικριώματα" },
        ]}
        title="Σκυροδέματα & Ικριώματα"
        description="Υποστηρικτικές εργασίες όταν μια ανακαίνιση ή παρέμβαση όψης το απαιτεί."
        image={scaffolding.image}
        imageAlt="Ικριώματα, ενδεικτική εικόνα"
      />

      <section className="bg-white section-pad">
        <div className="container-site">
          <div className="grid gap-6 lg:grid-cols-2">
            {[
              { service: concrete, id: "skyrodemata" },
              { service: scaffolding, id: "ikriomata" },
            ].map(({ service, id }, i) => (
              <Reveal key={id} delay={i * 80}>
                <article
                  id={id}
                  className="scroll-mt-28 overflow-hidden rounded-btn border border-charcoal/10 bg-surface"
                >
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <h2 className="text-2xl font-bold text-charcoal">
                      {service.title}
                    </h2>
                    <p className="mt-3 leading-relaxed text-muted">
                      {service.description}
                    </p>
                    <ul className="mt-4 space-y-1.5">
                      {service.applications.map((item) => (
                        <li key={item} className="text-sm text-muted">
                          • {item}
                        </li>
                      ))}
                    </ul>
                    <Button asChild className="mt-6">
                      <Link href={`/epikoinonia?service=${service.slug}`}>
                        Ζητήστε Προσφορά
                      </Link>
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface section-pad">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              title="Αίτημα προσφοράς"
              description="Περιγράψτε συνοπτικά τι χρειάζεστε."
              className="mb-8"
            />
            <QuoteRequestForm defaultService="skyrodemata" />
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
