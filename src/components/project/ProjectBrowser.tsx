"use client";

import { useMemo, useState } from "react";
import { projectFilters, projects } from "@/data/projects";
import { ProjectCard } from "@/components/project/ProjectCard";
import { cn } from "@/lib/utils";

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
                  ? "border-charcoal bg-charcoal text-ivory"
                  : "border-charcoal/20 bg-transparent text-charcoal hover:border-bronze",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:gap-5">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} className="min-h-[24rem]" />
        ))}
      </div>
    </div>
  );
}
