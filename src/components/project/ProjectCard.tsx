import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  className,
  priority = false,
}: {
  project: Project;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/erga/${project.slug}`}
      className={cn(
        "group relative block min-h-[22rem] overflow-hidden bg-night-950 text-mist",
        className,
      )}
    >
      <Image
        src={project.coverImage}
        alt={project.coverAlt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.045]"
        style={{ objectPosition: project.focal }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-night-950/90 via-night-950/20 to-transparent transition-opacity duration-500 group-hover:from-night-950/95" />
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em]">
            <span className="text-mist/80">{project.categoryLabel}</span>
          </div>
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-mist/30 text-mist transition-all duration-400 ease-premium group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-gold group-hover:bg-gold group-hover:text-night-950">
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.25} />
          </span>
        </div>
        <h3 className="mt-3 max-w-[18ch] font-serif text-[2rem] leading-none tracking-[-0.03em] transition-transform duration-500 ease-premium group-hover:translate-x-1 sm:text-4xl">
          {project.title}
        </h3>
      </div>
    </Link>
  );
}
