import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";
import { DiscussBand } from "@/components/shared/DiscussBand";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { ServiceProcess } from "@/components/services/ServiceProcess";

export function ServiceDetail({
  service,
  others,
}: {
  service: Service;
  others: Service[];
}) {
  return (
    <>
      <PageHero
        eyebrow={`${service.index}  ·  ${service.eyebrow}`}
        title={service.heroHeading}
        lede={service.heroDescription}
        image={service.image}
        imageAlt={service.imageAlt}
        focal={service.focal}
        cta={{
          href: `/epikoinonia?service=${service.slug}`,
          label: service.ctaLabel,
        }}
        crumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Υπηρεσίες", href: "/ypiresies" },
          { label: service.shortTitle },
        ]}
      />

      <section className="bg-paper section-pad">
        <div className="container-site grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.25] tracking-[-0.03em] text-charcoal">
              {service.description}
            </p>
            <div className="mt-10 space-y-10">
              {service.detail.map((section, index) => (
                <div key={section.title}>
                  <p className="font-serif text-bronze">
                    0{index + 1} — {section.title}
                  </p>
                  <p className="mt-3 text-base leading-[1.8] text-muted">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <aside className="lg:sticky lg:top-28 lg:col-span-4 lg:col-start-9">
            <Reveal delay={120}>
              <p className="text-[11px] uppercase tracking-[0.22em] text-bronze">
                Ενδεικτικό αντικείμενο
              </p>
              <ul className="mt-6">
                {service.applications.map((item, index) => (
                  <li
                    key={item}
                    className="flex gap-4 border-t border-charcoal/12 py-4 text-[15px] leading-snug text-charcoal"
                  >
                    <span className="font-serif text-bronze">
                      0{index + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/epikoinonia?service=${service.slug}`}
                className="mt-8 inline-flex h-12 w-full items-center justify-center bg-charcoal px-6 text-sm font-medium tracking-wide text-ivory transition-colors hover:bg-bronze hover:text-charcoal sm:w-auto"
              >
                {service.ctaLabel}
              </Link>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Περιγράψτε τον χώρο και το εύρος. Θα δούμε μαζί αν αυτό το έργο
                μας αφορά.
              </p>
            </Reveal>
          </aside>
        </div>
      </section>

      <ServiceProcess steps={service.process} />

      <section className="bg-paper section-pad">
        <div className="container-site">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="display max-w-xl text-[clamp(2rem,4vw,3.5rem)]">
                Οπτική κατεύθυνση
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-muted">
                Ενδεικτικές εικόνες για το χαρακτήρα της υπηρεσίας. Δεν
                αντιστοιχούν σε συγκεκριμένο έργο.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-12 lg:gap-5">
            <Reveal className="relative min-h-[22rem] overflow-hidden bg-charcoal lg:col-span-7 lg:min-h-[34rem]">
              <Image
                src={service.gallery[0]?.src ?? service.image}
                alt={service.gallery[0]?.alt ?? service.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-premium hover:scale-[1.03]"
              />
            </Reveal>
            <div className="grid gap-4 lg:col-span-5">
              {(service.gallery.slice(1, 3).length
                ? service.gallery.slice(1, 3)
                : [{ src: service.image, alt: service.imageAlt }]
              ).map((image, index) => (
                <Reveal
                  key={image.src}
                  delay={80 + index * 80}
                  className="relative min-h-[16rem] overflow-hidden bg-charcoal lg:min-h-[16.25rem]"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-premium hover:scale-[1.03]"
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory section-pad">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="display text-[clamp(2rem,3.5vw,3.25rem)]">
              Συχνές ερωτήσεις
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Οι απαντήσεις είναι κατευθυντήριες. Το ακριβές εύρος ορίζεται μετά
              την αξιολόγηση κάθε χώρου.
            </p>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-7 lg:col-start-6">
            <FAQAccordion items={service.faqs} />
          </Reveal>
        </div>
      </section>

      <section className="bg-paper section-pad">
        <div className="container-site">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <h2 className="display text-[clamp(2rem,3.5vw,3.25rem)]">
                Άλλες υπηρεσίες
              </h2>
              <Link
                href="/ypiresies"
                className="hidden items-center gap-2 text-sm tracking-wide text-charcoal sm:inline-flex"
              >
                Όλες
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.25} />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {others.map((item, index) => (
              <Reveal key={item.slug} delay={index * 70}>
                <Link
                  href={item.href}
                  className="group relative block min-h-[22rem] overflow-hidden bg-charcoal text-ivory"
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.04]"
                    style={{ objectPosition: item.focal }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="font-serif text-xl text-bronze">{item.index}</p>
                    <h3 className="mt-2 font-serif text-2xl tracking-[-0.03em]">
                      {item.shortTitle}
                    </h3>
                    <p className="mt-3 line-clamp-2 text-sm text-ivory/75">
                      {item.summary}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <DiscussBand
        title="Η επόμενη ιδέα σας μπορεί να ξεκινήσει εδώ."
        text="Πείτε μας τι έχετε στο μυαλό σας. Θα χαρούμε να γνωρίσουμε το έργο σας και να συζητήσουμε τις δυνατότητές του."
        ctaLabel={service.ctaLabel}
        href={`/epikoinonia?service=${service.slug}`}
      />
    </>
  );
}
