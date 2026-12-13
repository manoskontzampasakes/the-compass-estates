"use client";

import { useMemo, useState } from "react";
import { projectFilters, projects } from "@/data/projects";
import { ProjectCard } from "@/components/project/ProjectCard";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/Reveal";

export function ProjectBrowser() {
  const [filter, setFilter] = useState("all");
  const filtered = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((project) => project.category === filter);
  }, [filter]);

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Φίλτρο έργων">
        {projectFilters.map((item) => {
          const selected = filter === item.value;
          return (
            <button
              key={item.value}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setFilter(item.value)}
              className={cn(
                "h-11 shrink-0 border px-4 text-sm transition-colors",
                selected
                  ? "border-white/20 bg-night-950 text-mist"
                  : "border-white/20 bg-transparent text-mist hover:border-gold",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:gap-5">
        {filtered.map((project, index) => (
          <Reveal key={`${filter}-${project.slug}`} delay={(index % 2) * 110}>
            <ProjectCard project={project} className="min-h-[24rem]" />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
