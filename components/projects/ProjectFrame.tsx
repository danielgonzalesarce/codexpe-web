"use client";

import { ProjectSiteThumbnail } from "@/components/projects/ProjectSiteThumbnail";
import type { Project } from "@/data/projects";

type ProjectFrameProps = {
  project: Project;
  className?: string;
  size?: "md" | "lg";
  priority?: boolean;
};

function isMobileCategory(category: string) {
  return category.toLowerCase().includes("app");
}

/** Marco moderno con la primera sección real del sitio. */
export function ProjectFrame({
  project,
  className = "",
  size = "lg",
  priority = false,
}: ProjectFrameProps) {
  const mobile = isMobileCategory(project.category);
  const host = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `codexpe.dev/${project.slug}`;

  if (mobile) {
    return (
      <div className={`mx-auto w-full max-w-[220px] md:max-w-[260px] ${className}`}>
        <div className="overflow-hidden rounded-[2rem] border-[3px] border-[#1c2433] bg-[#0b1220] shadow-lg">
          <div className="bg-[#0b1220] px-8 py-2">
            <div className="mx-auto h-1.5 w-16 rounded-full bg-white/15" />
          </div>
          <div className={size === "lg" ? "aspect-[9/16]" : "aspect-[9/15]"}>
            <ProjectSiteThumbnail project={project} priority={priority} />
          </div>
          <div className="bg-[#0b1220] py-2">
            <div className="mx-auto h-1 w-10 rounded-full bg-white/20" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full ${className}`}>
      <div className="overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface shadow-lg">
        <div className="flex items-center gap-2 border-b border-border bg-[#f5f5f7] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" aria-hidden="true" />
          <span className="ml-2 flex h-6 flex-1 items-center truncate rounded-md bg-white px-3 font-mono text-[10px] text-text-muted shadow-xs">
            {host}
          </span>
        </div>
        <div className={size === "lg" ? "aspect-[16/10]" : "aspect-[16/9]"}>
          <ProjectSiteThumbnail project={project} priority={priority} />
        </div>
      </div>
    </div>
  );
}
