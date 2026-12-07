"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { Reveal } from "@/components/shared/Reveal";

export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const mobileItems = projects.slice(0, 4);
  const laptopItems = projects.slice(0, 6);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir * Math.min(320, el.clientWidth * 0.7),
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-charcoal text-white py-12 sm:py-16 lg:py-24">
      <div className="container-site">
        {/* Mobile / tablet grid */}
        <div className="lg:hidden">
          <Reveal direction="up">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
                  Έργα
                </p>
                <h2 className="mt-2 text-[1.55rem] font-semibold leading-[1.15] tracking-[-0.025em]">
                  Ενδεικτικά έργα μας.
                </h2>
                <p className="mt-3 max-w-md text-[14px] leading-relaxed text-white/65">
                  Ενδεικτικές παρουσιάσεις (demo), όχι επαληθευμένο χαρτοφυλάκιο.
                </p>
              </div>
              <Link
                href="/erga"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white/85"
              >
                Όλα τα έργα
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {mobileItems.map((project, i) => (
              <Reveal key={project.slug} delay={i * 50} direction="up">
                <Link
                  href={`/erga/${project.slug}`}
                  className="group relative block overflow-hidden rounded-card bg-graphite"
                >
                  <div className="relative aspect-[5/4] overflow-hidden sm:aspect-[4/5]">
                    <Image
                      src={project.coverImage}
                      alt={project.coverAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-premium group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" />
                    {project.isDemo && (
                      <span className="absolute left-3 top-3 rounded-btn bg-white/95 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-charcoal">
                        Demo
                      </span>
                    )}
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/75">
                        {project.categoryLabel}
                      </p>
                      <h3 className="mt-1 line-clamp-2 text-[15px] font-semibold leading-snug text-white">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Laptop: copy left + slanted carousel right */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-14">
          <Reveal className="lg:col-span-4" direction="up">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
              Έργα
            </p>
            <h2 className="mt-3 text-[clamp(1.85rem,2.8vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.025em]">
              Ενδεικτικά έργα μας.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/65">
              Ενδεικτικές παρουσιάσεις κατηγοριών εργασιών. Οι εικόνες είναι
              demo και δεν αποτελούν επαληθευμένο χαρτοφυλάκιο.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-brand hover:bg-brand"
                aria-label="Προηγούμενα"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-brand hover:bg-brand"
                aria-label="Επόμενα"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                href="/erga"
                className="ml-2 text-sm font-semibold text-white/80 transition hover:text-brand"
              >
                Όλα τα έργα
              </Link>
            </div>
          </Reveal>

          <div className="min-w-0 lg:col-span-8">
            <div
              ref={scrollerRef}
              className="flex gap-5 overflow-x-auto pb-3 scrollbar-none xl:gap-6"
            >
              {laptopItems.map((project) => (
                <Link
                  key={project.slug}
                  href={`/erga/${project.slug}`}
                  className="group relative w-[220px] shrink-0 xl:w-[240px]"
                >
                  <div
                    className="relative aspect-[3/4] overflow-hidden bg-graphite shadow-card transition-transform duration-500 group-hover:-translate-y-1"
                    style={{
                      clipPath: "polygon(11% 0, 100% 0, 89% 100%, 0 100%)",
                    }}
                  >
                    <Image
                      src={project.coverImage}
                      alt={project.coverAlt}
                      fill
                      sizes="240px"
                      className="object-cover transition-transform duration-700 ease-premium group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-transparent" />
                    {project.isDemo && (
                      <span className="absolute left-[16%] top-3 rounded-btn bg-white/95 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-charcoal">
                        Demo
                      </span>
                    )}
                    <div className="absolute inset-x-0 bottom-0 px-[14%] pb-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/75">
                        {project.categoryLabel}
                      </p>
                      <h3 className="mt-1 line-clamp-3 text-sm font-semibold leading-snug text-white">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
