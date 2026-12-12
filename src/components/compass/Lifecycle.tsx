"use client";

import Image from "next/image";
import { ClipboardList, HardHat, KeyRound, Layers } from "lucide-react";
import { homeImages } from "@/data/images";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { Reveal } from "@/components/shared/Reveal";
import { Eyebrow } from "@/components/compass/ui";
import { cn } from "@/lib/utils";
import { motion } from "@/lib/motion";

const steps = [
  {
    icon: ClipboardList,
    title: "Αξιολόγηση",
    text: "Εντοπισμός ευκαιριών και ανάλυση δυνατοτήτων ανάπτυξης.",
    points: ["Θέση και χαρακτηριστικά", "Πολεοδομικό πλαίσιο", "Σκοπιμότητα"],
  },
  {
    icon: Layers,
    title: "Ανάπτυξη",
    text: "Σχεδιασμός και ωρίμανση επενδυτικών ακινήτων.",
    points: ["Πρόγραμμα χρήσεων", "Συντονισμός μελετών", "Αδειοδότηση"],
  },
  {
    icon: HardHat,
    title: "Κατασκευή",
    text: "Υλοποίηση με έμφαση στην ποιότητα, τη λειτουργικότητα και τη διάρκεια.",
    points: ["Οργάνωση εργοταξίου", "Επιλογή υλικών", "Έλεγχος ποιότητας"],
  },
  {
    icon: KeyRound,
    title: "Διαχείριση",
    text: "Εκμίσθωση και ολοκληρωμένη διαχείριση για σταθερή αξιοποίηση.",
    points: ["Εκμίσθωση", "Λειτουργία", "Φροντίδα στον χρόνο"],
  },
] as const;

export function Lifecycle() {
  const [ref, active] = useInViewOnce<HTMLOListElement>(0.2);

  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] bg-night-850 py-20 sm:py-28 lg:py-0">
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[34%] lg:block">
        <Image
          src={homeImages.lifecycle}
          alt=""
          fill
          sizes="34vw"
          className="img-fade-right object-cover object-[30%_center] opacity-90"
        />
      </div>

      <div className="container-site relative lg:py-28">
        <div className="lg:ml-[28%]">
          <Reveal>
            <Eyebrow>Η διαδρομή της αξίας</Eyebrow>
            <h2 className="h-display mt-5 text-[clamp(2.1rem,3.8vw,3.4rem)] text-mist">
              Από την ευκαιρία στην αξία
            </h2>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-[1.75] text-mist/75">
              Ένας ολοκληρωμένος κύκλος δραστηριοτήτων που μετατρέπει τα ακίνητα
              σε μακροχρόνια αξία.
            </p>
          </Reveal>

          <ol
            ref={ref}
            className="relative mt-14 grid gap-12 pl-10 md:grid-cols-4 md:gap-6 md:pl-0 md:pt-[84px]"
          >
            {/* Track: vertical on mobile, horizontal from md. */}
            <span
              aria-hidden
              className="absolute bottom-2 left-[11px] top-2 w-px bg-white/[0.1] md:bottom-auto md:left-0 md:right-0 md:top-[64px] md:h-px md:w-auto"
            />
            <span
              aria-hidden
              className={cn(
                "absolute bottom-2 left-[11px] top-2 w-px origin-top bg-gradient-to-b from-gold via-gold/80 to-gold/30 transition-transform ease-premium md:bottom-auto md:left-0 md:right-0 md:top-[64px] md:h-px md:w-auto md:origin-left md:bg-gradient-to-r",
                active ? "scale-100" : "scale-y-0 md:scale-x-0 md:scale-y-100",
              )}
              style={{ transitionDuration: `${motion.duration.cinematic}ms` }}
            />

            {steps.map((step, index) => {
              const Icon = step.icon;
              const delay = 200 + index * 220;
              return (
                <li key={step.title} className="relative">
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -left-10 top-1 flex h-[23px] w-[23px] items-center justify-center rounded-full border border-gold/60 bg-night-850 transition-[opacity,transform] ease-premium md:-top-[31px] md:left-0",
                      active ? "scale-100 opacity-100" : "scale-50 opacity-0",
                    )}
                    style={{ transitionDuration: "500ms", transitionDelay: `${delay}ms` }}
                  >
                    <span className="h-[7px] w-[7px] rounded-full bg-gold" />
                  </span>

                  <div
                    className={cn(
                      "transition-[opacity,transform] ease-premium",
                      active ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                    )}
                    style={{
                      transitionDuration: `${motion.duration.reveal}ms`,
                      transitionDelay: `${delay + 80}ms`,
                    }}
                  >
                    <div className="flex items-end gap-4 md:absolute md:-top-[84px] md:left-0">
                      <Icon className="h-9 w-9 text-gold" strokeWidth={1} aria-hidden />
                      <span className="pb-1 text-xs tracking-[0.2em] text-mist/55">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 text-[1.3rem] font-medium text-mist md:mt-0">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-mist/65">
                      {step.text}
                    </p>
                    <ul className="mt-4 space-y-1.5 border-t border-white/[0.07] pt-4">
                      {step.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-2.5 text-[13px] text-mist/55"
                        >
                          <span className="h-px w-3 bg-gold/70" aria-hidden />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
