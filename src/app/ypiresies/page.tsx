import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { DiscussBand } from "@/components/shared/DiscussBand";
import { images } from "@/data/images";
import { services } from "@/data/services";
import { createMetadata } from "@/lib/seo";
import { Reveal } from "@/components/shared/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";

export const metadata = createMetadata({
  title: "Υπηρεσίες: Κατασκευή, Ανακαίνιση, Αξιοποίηση και Διαχείριση Ακινήτων",
  description:
    "Οι υπηρεσίες της THE COMPASS ESTATES στην Αττική: κατασκευή κατοικιών και πολυκατοικιών, ανακαινίσεις, αξιοποίηση οικοπέδων και ακινήτων, μίσθωση και διαχείριση.",
  path: "/ypiresies",
  image: images.servicesHero,
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Οι υπηρεσίες μας"
        title="Δημιουργία, κατασκευή και αναβάθμιση χώρων με προοπτική."
        lede="Κάθε ακίνητο έχει διαφορετικές ανάγκες και κάθε έργο απαιτεί τη δική του προσέγγιση. Οι υπηρεσίες του THE COMPASS ESTATES καλύπτουν διαφορετικά στάδια δημιουργίας και εξέλιξης ενός ακινήτου, από την κατασκευή νέων χώρων έως την αναβάθμιση υφιστάμενων."
        image={images.servicesHero}
        imageAlt="Λεπτομέρεια ξύλινης επένδυσης σε σύγχρονο κτίριο"
        crumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Υπηρεσίες" },
        ]}
      />

      <section className="seam section-pad">
        <div className="container-site space-y-20 lg:space-y-28">
          {services.map((service, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={service.slug}
                className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <ImageReveal
                  wipe={reversed ? "right" : "left"}
                  className={`lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}
                >
                <Link
                  href={service.href}
                  aria-label={`Προβολή λεπτομερειών υπηρεσίας: ${service.title}`}
                  className="group relative block aspect-[4/5] overflow-hidden bg-night-950 sm:aspect-[16/11]"
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.03]"
                    style={{ objectPosition: service.focal }}
                  />
                </Link>
                </ImageReveal>
                <Reveal delay={140} className={`lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}>
                  <p className="font-serif text-3xl text-gold">{service.index}</p>
                  <h2 className="display mt-4 text-4xl sm:text-5xl">
                    <Link href={service.href} className="hover:text-gold">
                      {service.title}
                    </Link>
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-mist/70">
                    {service.description}
                  </p>
                  <Link
                    href={service.href}
                    className="mt-6 inline-flex items-center gap-2 text-sm tracking-wide"
                  >
                    Δείτε την υπηρεσία
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.25} />
                  </Link>
                </Reveal>
              </article>
            );
          })}
        </div>
        <p className="container-site mt-16 max-w-2xl text-base leading-relaxed text-mist/70">
          Η κατάλληλη λύση ξεκινά πάντα από την κατανόηση του έργου.
        </p>
      </section>

      <DiscussBand />
    </>
  );
}
