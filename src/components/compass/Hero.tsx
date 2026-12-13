"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Building2, ChartColumnIncreasing, KeyRound, Layers, MoveRight } from "lucide-react";
import { homeImages } from "@/data/images";
import { TextReveal } from "@/components/motion/TextReveal";
import { GoldButton, LineButton } from "@/components/compass/ui";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";
import { motion } from "@/lib/motion";

const pillars = [
  {
    icon: Building2,
    title: "Κατασκευές",
    text: "Κτιριακά έργα υψηλών προδιαγραφών",
    href: "/ypiresies/kataskevi-ktirion",
  },
  {
    icon: Layers,
    title: "Ανάπτυξη Ακινήτων",
    text: "Επενδύσεις και αξιοποίηση γης",
    href: "/ypiresies/anaptyxi-akiniton",
  },
  {
    icon: KeyRound,
    title: "Αγοραπωλησίες",
    text: "Απόκτηση και διάθεση ακινήτων",
    href: "/epikoinonia?service=anazitisi",
  },
  {
    icon: ChartColumnIncreasing,
    title: "Διαχείριση Ακινήτων",
    text: "Εκμίσθωση και ολοκληρωμένη διαχείριση",
    href: "/ypiresies/diacheirisi-akiniton",
  },
] as const;

export function Hero() {
  const frame = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Slow settle from 1.04 to 1, then a light parallax on large screens only.
  useEffect(() => {
    const node = frame.current;
    if (!node || reduced) return;

    node.style.transform = "scale(1.04)";
    const start = requestAnimationFrame(() => {
      node.style.transition = `transform ${motion.duration.cinematic}ms ${motion.ease}`;
      node.style.transform = "scale(1)";
    });

    const desktop = window.matchMedia("(min-width: 1024px)");
    let ticking = false;
    const onScroll = () => {
      if (!desktop.matches || ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900) * 0.12;
        node.style.transition = "none";
        node.style.transform = `translate3d(0, ${y}px, 0)`;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(start);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reduced]);

  const shown = entered || reduced;
  const fade = (delay: number, extra?: string) => ({
    className: cn(
      "transition-[opacity,transform] ease-premium",
      shown ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
      extra,
    ),
    style: {
      transitionDuration: `${motion.duration.reveal}ms`,
      transitionDelay: reduced ? undefined : `${delay}ms`,
    },
  });

  return (
    <section className="relative isolate overflow-hidden text-mist">
      <div className="relative">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div
            ref={frame}
            className="absolute -inset-y-[6%] inset-x-0 will-change-transform"
          >
            <Image
              src={homeImages.hero}
              alt="Σύγχρονη κατοικία με λευκούς όγκους και φωτισμένη είσοδο το σούρουπο"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[74%_center] lg:object-[center_40%]"
            />
          </div>
          <div className="hero-night-scrim absolute inset-0" />
        </div>

        <div className="container-site flex min-h-[100svh] flex-col justify-center pb-40 pt-32 lg:min-h-[min(100svh,960px)] lg:pb-44">
          <p
            {...fade(
              120,
              "flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-medium uppercase tracking-[0.22em] text-mist/85 sm:text-xs sm:tracking-[0.38em]",
            )}
          >
            <span>Κατασκευές</span>
            <MoveRight className="h-3.5 w-3.5 text-gold" strokeWidth={1.25} aria-hidden />
            <span>Ανάπτυξη</span>
            <MoveRight className="h-3.5 w-3.5 text-gold" strokeWidth={1.25} aria-hidden />
            <span>Ακίνητα</span>
          </p>

          <TextReveal
            as="h1"
            active={entered}
            delay={240}
            className="h-display mt-6 max-w-[21ch] text-[clamp(2.05rem,5.4vw,4.9rem)] text-mist"
            lines={["Σύγχρονες Κατασκευές", "& Ανάπτυξη Ακινήτων"]}
          />

          <p
            {...fade(
              560,
              "mt-7 max-w-[34rem] text-base leading-[1.7] text-mist/85 sm:text-[1.15rem]",
            )}
          >
            Κατασκευάζουμε κατοικίες και κτίρια, αξιοποιούμε οικόπεδα και
            διαχειριζόμαστε ακίνητα σε όλη την Αττική, με έδρα το Χαϊδάρι. Ένας
            συνεργάτης από την πρώτη ιδέα ως τη λειτουργία του ακινήτου.
          </p>

          <div
            {...fade(
              700,
              "mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5",
            )}
          >
            <GoldButton href="/erga">Τα Έργα μας</GoldButton>
            <LineButton href="/etaireia">Η Εταιρεία</LineButton>
          </div>
        </div>
      </div>

      {/* Business activities strip, anchored to the hero's lower edge. */}
      <div className="relative z-10 -mt-24 sm:-mt-28">
        <div className="container-site">
          <ul
            aria-label="Δραστηριότητες"
            {...fade(
              860,
              "grid border border-white/[0.1] bg-night-900/85 backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4",
            )}
          >
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <li
                  key={pillar.title}
                  className={cn(
                    "relative",
                    index > 0 && "border-t border-white/[0.08]",
                    index === 1 && "sm:border-t-0",
                    index % 2 === 1 && "sm:border-l",
                    "lg:border-l-0 lg:border-t-0",
                    index > 0 &&
                      "lg:before:absolute lg:before:inset-y-7 lg:before:left-0 lg:before:w-px lg:before:bg-white/[0.12]",
                  )}
                >
                  <Link
                    href={pillar.href}
                    className="group flex h-full items-center gap-5 px-6 py-6 transition-colors duration-300 ease-premium hover:bg-white/[0.03] lg:px-7 lg:py-8 xl:px-9"
                  >
                    <Icon
                      className="h-10 w-10 shrink-0 text-gold transition-transform duration-300 ease-premium group-hover:-translate-y-0.5 xl:h-11 xl:w-11"
                      strokeWidth={1}
                      aria-hidden
                    />
                    <span className="min-w-0">
                      <span className="block text-[1.02rem] font-medium text-mist transition-colors duration-300 group-hover:text-gold-light lg:text-[1.08rem]">
                        {pillar.title}
                      </span>
                      <span className="mt-1 block text-[13px] leading-snug text-mist/60">
                        {pillar.text}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
