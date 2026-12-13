"use client";

import Link from "next/link";
import { processSteps } from "@/data/company";
import { Reveal } from "@/components/shared/Reveal";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { cn } from "@/lib/utils";

export function ProcessSection({
  id = "diadikasia",
  showIntro = true,
}: {
  id?: string;
  showIntro?: boolean;
}) {
  const [ref, active] = useInViewOnce<HTMLDivElement>(0.18, "0px 0px -8% 0px");

  return (
    <section id={id} className="seam scroll-mt-24 bg-night-850/45 section-pad">
      <div className="container-site">
        {showIntro ? (
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold">
              Η διαδικασία
            </p>
            <h2 className="display mt-4 max-w-3xl text-[clamp(2.3rem,4.6vw,4.15rem)]">
              Από την πρώτη συζήτηση στην υλοποίηση.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist/70">
              Η δημιουργία ενός νέου χώρου ή η αναβάθμιση ενός ακινήτου
              χρειάζεται καθαρή επικοινωνία και σωστή κατανόηση των απαιτήσεων.
              Η διαδικασία ξεκινά με μια συζήτηση και εξελίσσεται σύμφωνα με τις
              ανάγκες κάθε έργου.
            </p>
            <Link
              href="/diadikasia"
              className="mt-6 inline-flex text-sm tracking-wide text-mist underline decoration-gold underline-offset-4"
            >
              Δείτε τη διαδικασία αναλυτικά
            </Link>
          </Reveal>
        ) : null}

        <div
          ref={ref}
          className={`relative ${showIntro ? "mt-16 lg:mt-24" : ""}`}
        >
          {/* Mobile / tablet vertical track */}
          <div
            className="pointer-events-none absolute left-[1.15rem] top-3 hidden h-[calc(100%-1.5rem)] w-px bg-night-950/10 sm:block lg:hidden"
            aria-hidden
          />
          <div
            className={cn(
              "pointer-events-none absolute left-[1.15rem] top-3 hidden h-[calc(100%-1.5rem)] w-px origin-top bg-gold sm:block lg:hidden",
              "transition-transform duration-[1200ms] ease-premium",
              active ? "scale-y-100" : "scale-y-0",
            )}
            aria-hidden
          />

          {/* Desktop horizontal track */}
          <div
            className="pointer-events-none absolute inset-x-0 top-5 hidden h-px bg-night-950/10 lg:block"
            aria-hidden
          />
          <div
            className={cn(
              "pointer-events-none absolute inset-x-0 top-5 hidden h-px origin-left bg-gold lg:block",
              "transition-transform duration-[1200ms] ease-premium",
              active ? "scale-x-100" : "scale-x-0",
            )}
            aria-hidden
          />

          <ol className="grid gap-12 lg:grid-cols-4 lg:gap-8">
            {processSteps.map((step, index) => (
              <li
                key={step.step}
                className={cn(
                  "relative grid grid-cols-[auto_1fr] gap-5 transition-[opacity,transform] duration-700 ease-premium lg:block",
                  active
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0",
                )}
                style={{
                  transitionDelay: active ? `${180 + index * 120}ms` : undefined,
                }}
              >
                <span className="relative z-10 flex h-10 w-10 items-center justify-center bg-night-850/70 font-serif text-lg text-gold lg:mb-8">
                  {step.step}
                </span>
                <div className="lg:pr-6">
                  <h3 className="font-serif text-3xl tracking-[-0.03em]">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-mist/70">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
