"use client";

import {
  CheckCircle2,
  ClipboardList,
  HardHat,
  MessageCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { processSteps } from "@/data/company";
import { Reveal } from "@/components/shared/Reveal";

const icons: LucideIcon[] = [
  MessageCircle,
  ClipboardList,
  HardHat,
  CheckCircle2,
];

export function ApproachSteps() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-24">
      <div className="container-site">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-20">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28" direction="up">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
              Διαδικασία
            </p>
            <h2 className="mt-3 text-[1.55rem] font-semibold leading-[1.12] tracking-[-0.025em] text-charcoal sm:text-[clamp(1.85rem,2.8vw,2.65rem)]">
              Από την ιδέα στην παράδοση.
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-muted sm:mt-4 sm:text-[15px]">
              Σαφή βήματα, σταθερή ενημέρωση και οργανωμένη εκτέλεση, ώστε να
              γνωρίζετε τι ακολουθεί σε κάθε φάση της ανακαίνισης.
            </p>
          </Reveal>

          <div className="lg:col-span-7">
            <ol className="divide-y divide-charcoal/10 border-y border-charcoal/10">
              {processSteps.map((step, i) => {
                const Icon = icons[i] ?? CheckCircle2;
                return (
                  <li key={step.step} className="py-4 sm:py-5 lg:py-6">
                    <Reveal delay={i * 60} direction="up">
                      <div className="flex gap-3.5 sm:gap-5">
                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand sm:h-11 sm:w-11">
                          <Icon className="h-5 w-5" strokeWidth={1.75} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                            <span className="text-xs font-bold tracking-[0.18em] text-brand sm:text-sm">
                              {step.step}
                            </span>
                            <h3 className="text-base font-semibold tracking-[-0.01em] text-charcoal sm:text-lg">
                              {step.title}
                            </h3>
                          </div>
                          <p className="mt-1 text-[13px] leading-relaxed text-muted sm:mt-1.5 sm:text-sm">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
