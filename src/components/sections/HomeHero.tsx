import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Handshake,
  HardHat,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2200&q=80";

const trustItems = [
  { title: "Curated listings", icon: HardHat },
  { title: "Local expertise", icon: Layers },
  { title: "Transparent process", icon: CalendarDays },
  { title: "End-to-end support", icon: Handshake },
] as const;

export function HomeHero() {
  return (
    <section className="relative isolate bg-charcoal text-white">
      <div className="relative overflow-hidden lg:min-h-[calc(100svh-5.5rem)]">
        <div className="absolute inset-0">
          <Image
            src={HERO_IMAGE}
            alt="Σύγχρονη κατοικία με πισίνα, ενδεικτική εικόνα"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_38%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/55 to-charcoal" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/55 to-charcoal/25" />
        </div>

        <div className="absolute bottom-28 left-6 hidden flex-col items-center gap-3 xl:left-10 xl:flex">
          <span className="rotate-180 text-[10px] font-semibold uppercase tracking-[0.35em] text-white/50 [writing-mode:vertical-rl]">
            Scroll
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
        </div>

        <div className="relative z-10 mx-auto flex max-w-site flex-col justify-end px-5 pb-8 pt-[5.75rem] sm:px-6 sm:pb-10 sm:pt-28 lg:min-h-[calc(100svh-5.5rem)] lg:justify-center lg:px-8 lg:pb-24 lg:pt-24">
          <div className="max-w-xl lg:max-w-2xl xl:max-w-3xl">
            <div className="mb-3 flex items-center gap-3 sm:mb-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand sm:text-[11px] sm:tracking-[0.22em]">
                The Compass Estates
              </p>
              <span className="hidden h-px w-12 bg-brand lg:block" aria-hidden />
            </div>
            <h1 className="text-[1.9rem] font-semibold leading-[1.08] tracking-[-0.03em] text-balance sm:text-4xl lg:text-[3.25rem] xl:text-[3.6rem]">
              Find your next place with confidence.
            </h1>
            <p className="mt-3 max-w-md text-[14px] leading-relaxed text-white/90 sm:mt-5 sm:max-w-lg sm:text-base lg:text-lg">
              Residential and investment properties guided by clarity, taste, and a
              calm path from search to closing.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:gap-3 lg:mt-10">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/ypiresies">
                  Explore Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full border-white/35 bg-white/5 text-white hover:bg-white/12 hover:text-white sm:w-auto"
              >
                <Link href="/epikoinonia">Book a Consultation</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-20 border-t border-white/10 bg-charcoal">
        <div className="mx-auto grid max-w-site grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`flex items-start gap-3 px-4 py-4 sm:items-center sm:px-5 sm:py-5 lg:gap-3.5 lg:px-6 lg:py-6 ${
                  i % 2 === 0 ? "border-r border-white/10" : ""
                } ${i < 2 ? "border-b border-white/10 lg:border-b-0" : ""} ${
                  i < 3 ? "lg:border-r lg:border-white/10" : ""
                }`}
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-btn bg-brand/20 text-brand sm:mt-0 sm:h-9 sm:w-9">
                  <Icon
                    className="h-[18px] w-[18px]"
                    strokeWidth={1.85}
                  />
                </span>
                <p className="text-[12.5px] font-semibold leading-snug text-white sm:text-[13px] lg:text-sm">
                  {item.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
