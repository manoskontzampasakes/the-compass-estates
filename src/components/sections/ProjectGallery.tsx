"use client";

import { useMemo, useState } from "react";
import { projects, projectFilters } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";

export function ProjectGallery() {
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter(
      (p) => p.segment === filter || p.category === filter,
    );
  }, [filter]);

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2">
        {projectFilters.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setFilter(item.value)}
            className={cn(
              "rounded-btn border px-4 py-2 text-sm font-semibold transition",
              filter === item.value
                ? "border-brand bg-brand text-white"
                : "border-charcoal/20 bg-white text-charcoal hover:border-brand hover:text-brand",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="Δεν βρέθηκαν έργα"
          description="Δοκιμάστε άλλη κατηγορία φίλτρου."
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <Reveal key={project.slug} delay={i * 70} direction="up">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
