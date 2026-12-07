"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  Hammer,
  Home,
  Layers,
  Paintbrush,
  SquareStack,
  Thermometer,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Service } from "@/data/services";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";

const iconBySlug: Record<string, LucideIcon> = {
  thermomonoseis: Thermometer,
  gypsosanides: Layers,
  "dapeda-ependiseis": SquareStack,
  chromatismoi: Paintbrush,
  skyrodemata: Hammer,
  ikriomata: Hammer,
  "ydravlikes-egkatastaseis": Droplets,
  "eidikes-kataskeves": Home,
  "eidikes-ypiresies": Home,
};

export function HomeServices({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);
  const [, startTransition] = useTransition();
  const current = services[active] ?? services[0];
  if (!current) return null;

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-24">
      <div className="container-site">
        {/* ——— Mobile ——— */}
        <div className="lg:hidden">
          <Reveal direction="up">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
              Υπηρεσίες
            </p>
            <h2 className="mt-2 text-[1.55rem] font-semibold leading-[1.15] tracking-[-0.025em] text-charcoal">
              Ολοκληρωμένες κατασκευαστικές λύσεις.
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-muted">
              Από θερμομονώσεις και γυψοσανίδες έως χρωματισμούς, δάπεδα και
              υδραυλικά: καλύπτουμε ό,τι χρειάζεται μια ανακαίνιση.
            </p>
          </Reveal>

          <div className="relative mt-7 aspect-[16/10] overflow-hidden rounded-card bg-surface">
            <Image
              key={current.slug}
              src={current.image}
              alt={current.imageAlt}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>

          <ul className="mt-5 divide-y divide-charcoal/10 border-y border-charcoal/10">
            {services.map((service, i) => {
              const Icon = iconBySlug[service.slug] ?? Home;
              const selected = i === active;
              return (
                <li key={service.slug}>
                  <button
                    type="button"
                    onClick={() => startTransition(() => setActive(i))}
                    className={cn(
                      "flex w-full items-center gap-3 py-3.5 text-left transition",
                      selected ? "text-charcoal" : "text-charcoal/70",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-btn",
                        selected
                          ? "bg-brand text-white"
                          : "bg-surface text-brand",
                      )}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <span className="min-w-0 flex-1 text-[14px] font-semibold">
                      {service.shortTitle}
                    </span>
                    {selected ? (
                      <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 rounded-card bg-surface p-4">
            <h3 className="text-base font-semibold text-charcoal">
              {current.title}
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-muted">
              {current.summary}
            </p>
            <Link
              href={current.href}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand"
            >
              Μάθετε περισσότερα
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <Link
            href="/ypiresies"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-btn border border-brand px-5 py-3 text-sm font-semibold text-brand"
          >
            Όλες οι Υπηρεσίες
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* ——— Laptop / desktop: mockup two-column ——— */}
        <div className="hidden lg:block">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            <Reveal className="lg:col-span-5" direction="up">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
                Υπηρεσίες
              </p>
              <h2 className="mt-3 text-[clamp(1.85rem,2.8vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-charcoal">
                Ολοκληρωμένες κατασκευαστικές λύσεις.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted xl:text-base">
                Από θερμομονώσεις και γυψοσανίδες έως χρωματισμούς, δάπεδα και
                υδραυλικά: καλύπτουμε ό,τι χρειάζεται μια ανακαίνιση, με καθαρή
                οργάνωση και προσεγμένη εκτέλεση.
              </p>
              <Link
                href="/ypiresies"
                className="mt-8 inline-flex items-center gap-2 rounded-btn border border-brand px-5 py-3 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
              >
                Όλες οι Υπηρεσίες
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={80} direction="up">
              <div className="relative aspect-[16/11] overflow-hidden rounded-card bg-surface shadow-soft xl:aspect-[16/10]">
                <div className="absolute inset-0 [clip-path:polygon(9%_0,100%_0,100%_100%,0_100%)]">
                  <Image
                    key={current.slug}
                    src={current.image}
                    alt={current.imageAlt}
                    fill
                    sizes="(max-width: 1280px) 55vw, 640px"
                    className="object-cover"
                    priority={false}
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-y-0 left-0 w-[9%]"
                  aria-hidden
                >
                  <div className="absolute inset-y-[-10%] left-[calc(9%-3px)] w-[3px] origin-center -skew-x-[12deg] bg-brand" />
                </div>
              </div>
            </Reveal>
          </div>

          <div
            className="mt-12 grid grid-cols-7 overflow-hidden rounded-card border border-charcoal/10"
            role="tablist"
          >
            {services.map((service, i) => {
              const Icon = iconBySlug[service.slug] ?? Home;
              const selected = i === active;
              return (
                <button
                  key={service.slug}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => startTransition(() => setActive(i))}
                  onMouseEnter={() => startTransition(() => setActive(i))}
                  className={cn(
                    "flex flex-col items-center gap-2.5 border-r border-charcoal/10 px-2 py-5 text-center transition last:border-r-0 xl:px-3 xl:py-6",
                    selected
                      ? "bg-brand-soft text-charcoal shadow-[inset_0_-3px_0_0_#C92332]"
                      : "bg-white text-muted hover:bg-surface hover:text-charcoal",
                  )}
                >
                  <Icon
                    className={cn(
                      "h-5 w-5 xl:h-6 xl:w-6",
                      selected ? "text-brand" : "text-charcoal/50",
                    )}
                    strokeWidth={1.6}
                  />
                  <span className="text-[11px] font-semibold leading-snug xl:text-xs">
                    {service.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between gap-6 border-b border-charcoal/8 pb-2">
            <p className="max-w-2xl text-[15px] leading-relaxed text-muted">
              <span className="font-semibold text-charcoal">{current.title}.</span>{" "}
              {current.summary}
            </p>
            <Link
              href={current.href}
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand transition hover:gap-3"
            >
              Μάθετε περισσότερα
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
