"use client";

import { useEffect, useRef, useState } from "react";
import { principles } from "@/data/company";
import { cn } from "@/lib/utils";

export function PrinciplesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReduceMotion(media.matches);
      if (media.matches) setActive(true);
    };
    sync();
    media.addEventListener("change", sync);

    const node = sectionRef.current;
    if (!node || media.matches) {
      return () => media.removeEventListener("change", sync);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.28, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", sync);
    };
  }, []);

  return (
    <section
      id="proseggisi"
      ref={sectionRef}
      className="scroll-mt-24 overflow-hidden bg-paper section-pad"
    >
      <div className="container-site">
        <div
          className={cn(
            "max-w-3xl transition-[opacity,transform] duration-700 ease-premium",
            active || reduceMotion
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0",
          )}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
            Γιατί The Compass
          </p>
          <h2 className="display mt-5 text-[clamp(2.3rem,4.6vw,4.15rem)]">
            Η σωστή κατεύθυνση κάνει τη διαφορά.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            Κανένα ακίνητο δεν είναι ίδιο με ένα άλλο. Γι’ αυτό δεν
            αντιμετωπίζουμε κάθε έργο με μια έτοιμη λύση. Ξεκινάμε από τις
            ανάγκες, εξετάζουμε τις δυνατότητες και διαμορφώνουμε μια προσέγγιση
            που ανταποκρίνεται στον πραγματικό σκοπό του έργου.
          </p>
        </div>

        <div className="relative mt-16 lg:mt-24">
          <div
            className="pointer-events-none absolute left-0 top-0 hidden h-px w-full bg-charcoal/10 lg:block"
            aria-hidden
          />
          <div
            className={cn(
              "pointer-events-none absolute left-0 top-0 hidden h-px origin-left bg-bronze lg:block",
              "transition-transform duration-[1200ms] ease-premium",
              active || reduceMotion ? "scale-x-100" : "scale-x-0",
            )}
            aria-hidden
          />

          <ol className="grid gap-0 lg:grid-cols-4">
            {principles.map((item, index) => (
              <li
                key={item.step}
                className={cn(
                  "group relative border-b border-charcoal/10 py-10 last:border-b-0",
                  "lg:border-b-0 lg:border-r lg:border-charcoal/10 lg:py-14 lg:last:border-r-0",
                  index === 0
                    ? "lg:pr-10"
                    : index === principles.length - 1
                      ? "lg:pl-10"
                      : "lg:px-10",
                )}
              >
                <span
                  className={cn(
                    "absolute left-0 top-0 hidden h-px w-8 -translate-y-1/2 bg-bronze lg:block",
                    "transition-[opacity,transform] duration-700 ease-premium",
                    active || reduceMotion
                      ? "scale-x-100 opacity-100"
                      : "scale-x-0 opacity-0",
                  )}
                  style={{
                    transitionDelay: reduceMotion
                      ? undefined
                      : `${280 + index * 140}ms`,
                  }}
                  aria-hidden
                />

                <div
                  className={cn(
                    "transition-[opacity,transform,filter] duration-700 ease-premium",
                    active || reduceMotion
                      ? "translate-y-0 opacity-100 blur-0"
                      : "translate-y-10 opacity-0 blur-[2px]",
                  )}
                  style={{
                    transitionDelay: reduceMotion
                      ? undefined
                      : `${220 + index * 140}ms`,
                  }}
                >
                  <div className="flex items-baseline gap-4 lg:block">
                    <p
                      className={cn(
                        "font-serif text-[3.25rem] leading-none tracking-[-0.04em] text-bronze sm:text-6xl",
                        "transition-transform duration-700 ease-premium group-hover:-translate-y-1",
                      )}
                    >
                      {item.step}
                    </p>
                    <h3 className="mt-0 font-serif text-[1.65rem] leading-[1.1] tracking-[-0.03em] lg:mt-8 lg:text-[1.85rem]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-4 max-w-[18rem] text-sm leading-relaxed text-muted lg:mt-5">
                    {item.description}
                  </p>
                </div>

                <div
                  className="mt-8 h-px w-12 origin-left bg-bronze/70 transition-transform duration-700 ease-premium group-hover:scale-x-150 lg:hidden"
                  aria-hidden
                />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
