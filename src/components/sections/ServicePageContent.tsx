import Image from "next/image";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";
import { CTASection } from "@/components/sections/CTASection";
import type { Service } from "@/data/services";

export function ServicePageContent({
  service,
  materialsGallery,
}: {
  service: Service;
  materialsGallery?: { src: string; alt: string; label: string }[];
}) {
  return (
    <>
      {materialsGallery?.length ? (
        <section className="border-b border-charcoal/5 bg-white py-12">
          <div className="container-site">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {materialsGallery.map((item, i) => (
                <Reveal key={item.label} delay={i * 60}>
                  <div className="group">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-card">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="25vw"
                        className="object-cover transition duration-700 ease-premium group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-charcoal">
                      {item.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-white section-pad">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="hairline mb-5" />
                <SectionHeading
                  eyebrow="Αναλυτικά"
                  title={service.title}
                  description={service.description}
                />
              </Reveal>

              <Reveal delay={80}>
                <div className="mt-12">
                  <h3 className="text-lg font-bold text-charcoal">
                    Τυπικές εφαρμογές
                  </h3>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {service.applications.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-muted"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {service.process?.length ? (
                <Reveal delay={120}>
                  <div className="mt-12">
                    <h3 className="text-lg font-bold text-charcoal">
                      Διαδικασία
                    </h3>
                    <ol className="mt-5 space-y-4">
                      {service.process.map((step, index) => (
                        <li key={step} className="flex gap-4">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-btn bg-brand text-xs font-bold text-white">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <p className="pt-1.5 text-sm text-muted">{step}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                </Reveal>
              ) : null}
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={100}>
                <QuoteRequestForm defaultService={service.slug} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {service.gallery?.length ? (
        <section className="bg-surface section-pad">
          <div className="container-site">
            <Reveal>
              <SectionHeading
                title="Ενδεικτικές φωτογραφίες"
                description="Οι εικόνες είναι ενδεικτικές και δεν παρουσιάζονται ως ολοκληρωμένα έργα της εταιρείας."
                className="mb-10"
              />
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.gallery.map((image, i) => (
                <Reveal key={image.src} delay={i * 60}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-card">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-700 ease-premium hover:scale-105"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {service.faqs?.length ? (
        <section className="bg-white section-pad">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading title="Συχνές ερωτήσεις" className="mb-8" />
              <FAQAccordion items={service.faqs} />
            </Reveal>
          </div>
        </section>
      ) : null}

      <CTASection
        title={`Ζητήστε προσφορά για ${service.shortTitle.toLowerCase()}`}
      />
    </>
  );
}
