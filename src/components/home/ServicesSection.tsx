import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";

const spans = [
  "lg:col-span-7 lg:row-span-2 min-h-[28rem] lg:min-h-full",
  "lg:col-span-5 min-h-[18rem]",
  "lg:col-span-5 min-h-[18rem]",
  "lg:col-span-12 min-h-[22rem] lg:min-h-[26rem]",
];

export function ServicesSection() {
  return (
    <section id="ypiresies" className="scroll-mt-24 bg-ivory section-pad">
      <div className="container-site">
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
            Τι κάνουμε
          </p>
          <h2 className="display mt-4 max-w-3xl text-[clamp(2.3rem,4.6vw,4.15rem)]">
            Οι δυνατότητες ενός ακινήτου δεν σταματούν σε αυτό που βλέπουμε
            σήμερα.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            Αναλαμβάνουμε έργα που αφορούν τη δημιουργία, την κατασκευή και την
            αναβάθμιση χώρων, με προσέγγιση προσαρμοσμένη στις ανάγκες και στα
            χαρακτηριστικά κάθε ακινήτου.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-12 lg:gap-5">
          {services.map((service, index) => (
            <Reveal
              key={service.slug}
              delay={index * 70}
              className={cn(spans[index])}
            >
              <Link
                href={service.href}
                className="group relative flex h-full min-h-[22rem] overflow-hidden bg-charcoal text-ivory"
                aria-label={`Προβολή λεπτομερειών υπηρεσίας: ${service.title}`}
              >
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes={
                    index === 0
                      ? "(max-width: 1024px) 100vw, 58vw"
                      : "(max-width: 1024px) 100vw, 42vw"
                  }
                  className="object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.04]"
                  style={{ objectPosition: service.focal }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/15 to-charcoal/10" />
                <div className="relative z-10 mt-auto flex w-full items-end justify-between gap-6 p-6 sm:p-8">
                  <div>
                    <p className="font-serif text-2xl text-bronze">
                      {service.index}
                    </p>
                    <h3 className="mt-3 font-serif text-3xl leading-none tracking-[-0.03em] sm:text-4xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/80">
                      {service.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm text-ivory/90">
                      Ανακαλύψτε περισσότερα
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.25}
                      />
                    </span>
                  </div>
                  <span className="mb-1 inline-flex h-11 w-11 shrink-0 items-center justify-center border border-ivory/40 transition-all duration-400 ease-premium group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-bronze group-hover:bg-bronze group-hover:text-charcoal">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.25} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
