"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { images } from "@/data/images";
import { TextReveal } from "@/components/motion/TextReveal";
import { ScrollCue } from "@/components/motion/ScrollCue";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";
import { motion } from "@/lib/motion";

export function HomeHero() {
  const frame = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const node = frame.current;
    if (!node || reduced) return;

    node.style.transform = "scale(1.12)";
    const start = requestAnimationFrame(() => {
      node.style.transition = `transform ${motion.duration.cinematic}ms ${motion.ease}`;
      node.style.transform = "scale(1.06)";
    });

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 800) * 0.14;
        node.style.transition = "none";
        node.style.transform = `translate3d(0, ${y}px, 0) scale(1.06)`;
        ticking = false;
      });
    };

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const onPointer = (event: PointerEvent) => {
      if (!finePointer || window.scrollY > 120) return;
      const nx = (event.clientX / window.innerWidth - 0.5) * 12;
      const ny = (event.clientY / window.innerHeight - 0.5) * 8;
      node.style.transition = "transform 400ms ease-out";
      node.style.transform = `translate3d(${nx}px, ${ny}px, 0) scale(1.06)`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    if (finePointer) {
      window.addEventListener("pointermove", onPointer, { passive: true });
    }

    return () => {
      cancelAnimationFrame(start);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [reduced]);

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-night-950 text-mist">
      <div className="absolute inset-0">
        <div
          ref={frame}
          className="absolute -inset-y-[8%] inset-x-0 will-change-transform"
          style={{
            transition: reduced
              ? undefined
              : `opacity ${motion.duration.focal}ms ${motion.ease}`,
            opacity: entered || reduced ? 1 : 0.001,
          }}
        >
          <Image
            src={images.hero}
            alt="Σύγχρονη κατοικία με λευκούς όγκους, μεγάλα υαλοστάσια και διαμορφωμένο κήπο"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_42%]"
          />
        </div>
      </div>
      <div className="hero-scrim absolute inset-0" />

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end">
        <div className="container-site pb-12 pt-28 sm:pb-16 lg:pb-20">
          <p
            className={cn(
              "text-[11px] font-medium uppercase tracking-[0.32em] text-mist/80 transition-[opacity,transform] ease-premium",
              entered || reduced
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0",
            )}
            style={{
              transitionDuration: `${motion.duration.reveal}ms`,
              transitionDelay: reduced ? undefined : "180ms",
            }}
          >
            THE COMPASS ESTATES · Construction & Property
          </p>

          <TextReveal
            as="h1"
            active={entered}
            delay={280}
            className="display mt-5 max-w-[18ch] text-[clamp(2.5rem,6.4vw,5rem)] text-mist"
            lines={["Από μια ιδέα", "στη σχεδιασμένη υλοποίηση."]}
          />

          <p
            className={cn(
              "mt-6 max-w-xl text-base leading-relaxed text-mist/85 sm:text-lg transition-[opacity,transform] ease-premium",
              entered || reduced
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0",
            )}
            style={{
              transitionDuration: `${motion.duration.reveal}ms`,
              transitionDelay: reduced ? undefined : "620ms",
            }}
          >
            Κάθε ακίνητο έχει τις δικές του δυνατότητες. Εξερευνούμε αυτές τις
            δυνατότητες και τις μετατρέπουμε σε χώρους με ουσία,
            λειτουργικότητα και προοπτική.
          </p>
          <p
            className={cn(
              "mt-3 max-w-xl text-sm leading-relaxed text-mist/70 transition-opacity ease-premium",
              entered || reduced ? "opacity-100" : "opacity-0",
            )}
            style={{
              transitionDuration: `${motion.duration.reveal}ms`,
              transitionDelay: reduced ? undefined : "700ms",
            }}
          >
            Από τη νέα κατασκευή έως την αναβάθμιση ενός υφιστάμενου ακινήτου,
            η προσέγγισή μας ξεκινά από αυτό που πραγματικά χρειάζεστε.
          </p>

          <div
            className={cn(
              "mt-8 flex flex-col gap-3 sm:flex-row sm:items-center transition-[opacity,transform] ease-premium",
              entered || reduced
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0",
            )}
            style={{
              transitionDuration: `${motion.duration.reveal}ms`,
              transitionDelay: reduced ? undefined : "780ms",
            }}
          >
            <Link
              href="/epikoinonia"
              className="inline-flex h-12 items-center justify-center bg-gold px-6 text-sm font-medium tracking-wide text-night-950 transition-colors duration-300 hover:brightness-110"
            >
              Συζητήστε το έργο σας
            </Link>
            <Link
              href="/etaireia"
              className="inline-flex h-12 items-center justify-center border border-mist/50 px-6 text-sm font-medium tracking-wide text-mist transition-colors duration-300 hover:border-mist hover:bg-night-850/70 hover:text-mist"
            >
              Ανακαλύψτε την προσέγγισή μας
            </Link>
          </div>
          <p
            className={cn(
              "mt-5 text-[11px] uppercase tracking-[0.22em] text-mist/55 transition-opacity",
              entered || reduced ? "opacity-100" : "opacity-0",
            )}
            style={{ transitionDelay: reduced ? undefined : "900ms" }}
          >
            Χώροι που γίνονται τόποι.
          </p>
        </div>
      </div>

      <ScrollCue
        className={cn(
          "transition-opacity duration-700",
          entered || reduced ? "opacity-100" : "opacity-0",
        )}
      />
    </section>
  );
}
