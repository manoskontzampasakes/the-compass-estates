"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function ServiceProcess({
  steps,
}: {
  steps: { title: string; description: string }[] | string[];
}) {
  const ref = useRef<HTMLElement>(null);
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

    const node = ref.current;
    if (!node || media.matches) {
      return () => media.removeEventListener("change", sync);
    }

    const activateIfSeen = () => {
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 0;
      if (rect.top < vh * 0.9 && rect.bottom > vh * 0.08) {
        setActive(true);
        return true;
      }
      if (rect.bottom < vh * 0.08) {
        setActive(true);
        return true;
      }
      return false;
    };

    if (activateIfSeen()) {
      return () => media.removeEventListener("change", sync);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (
          entry?.isIntersecting ||
          (entry && entry.boundingClientRect.bottom < 0)
        ) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: [0, 0.05, 0.15], rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(node);
    const onScroll = () => {
      if (activateIfSeen()) {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      media.removeEventListener("change", sync);
    };
  }, []);

  const normalized = steps.map((step) =>
    typeof step === "string"
      ? { title: step, description: "" }
      : step,
  );

  return (
    <section ref={ref} className="overflow-hidden bg-charcoal text-ivory section-pad">
      <div className="container-site">
        <div
          className={cn(
            "max-w-2xl transition-[opacity,transform] duration-700 ease-premium",
            active || reduceMotion
              ? "opacity-100"
              : "translate-y-8 opacity-0",
          )}
        >
          <p className="text-[11px] uppercase tracking-[0.22em] text-bronze">
            Η προσέγγισή μας
          </p>
          <h2 className="display mt-4 text-[clamp(2.1rem,4vw,3.6rem)]">
            Από την κατανόηση στην υλοποίηση
          </h2>
        </div>

        <div className="relative mt-14 lg:mt-20">
          <div
            className="pointer-events-none absolute left-0 top-5 hidden h-px w-full bg-ivory/15 lg:block"
            aria-hidden
          />
          <div
            className={cn(
              "pointer-events-none absolute left-0 top-5 hidden h-px origin-left bg-bronze lg:block",
              "transition-transform duration-[1100ms] ease-premium",
              active || reduceMotion ? "scale-x-100" : "scale-x-0",
            )}
            aria-hidden
          />

          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {normalized.map((step, index) => (
              <li
                key={`${step.title}-${index}`}
                className={cn(
                  "relative transition-[opacity,transform] duration-700 ease-premium",
                  active || reduceMotion
                    ? "opacity-100"
                    : "translate-y-8 opacity-0",
                )}
                style={{
                  transitionDelay: reduceMotion
                    ? undefined
                    : `${220 + index * 130}ms`,
                }}
              >
                <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center bg-charcoal font-serif text-lg text-bronze">
                  0{index + 1}
                </span>
                <h3 className="mt-6 font-serif text-xl tracking-[-0.02em] text-ivory">
                  {step.title}
                </h3>
                {step.description ? (
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-ivory/75">
                    {step.description}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
