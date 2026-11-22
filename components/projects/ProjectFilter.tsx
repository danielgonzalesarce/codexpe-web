"use client";

import { ProjectCard } from "@/components/projects/ProjectCard";
import type { Project } from "@/data/projects";
import { useMemo, useState } from "react";

type ProjectFilterProps = {
  projects: Project[];
  categories: string[];
};

export function ProjectFilter({ projects, categories }: ProjectFilterProps) {
  const [active, setActive] = useState<string>("Todos");

  const filtered = useMemo(() => {
    if (active === "Todos") return projects;
    return projects.filter((project) => project.category === active);
  }, [active, projects]);

  const options = ["Todos", ...categories];

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filtrar proyectos por categoría"
      >
        {options.map((category) => {
          const selected = active === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`min-h-11 rounded-full border px-4 text-sm font-medium transition-colors ${
                selected
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-white text-text-muted hover:border-primary/30 hover:text-text"
              }`}
              onClick={() => setActive(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-8 text-sm text-text-muted">
          No hay proyectos en esta categoría por ahora.
        </p>
      ) : null}
    </div>
  );
}
