import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  return (
    <Link
      href={`/erga/${project.slug}`}
      className={cn(
        "group relative block aspect-[4/3] overflow-hidden rounded-card shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
        className,
      )}
    >
      <Image
        src={project.coverImage}
        alt={project.coverAlt}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/25 to-transparent" />
      <div className="absolute left-3 top-3 rounded-btn bg-brand px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
        Demo
      </div>
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/75">
          {project.categoryLabel}
        </p>
        <h3 className="mt-1.5 text-base font-bold leading-snug text-white sm:text-lg">
          {project.title}
        </h3>
      </div>
    </Link>
  );
}
