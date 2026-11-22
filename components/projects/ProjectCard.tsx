"use client";

import { ProjectSiteThumbnail } from "@/components/projects/ProjectSiteThumbnail";
import type { Project } from "@/data/projects";
import { trackEvent } from "@/lib/analytics";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group h-full">
      <Link
        href={`/proyectos/${project.slug}`}
        className="flex h-full flex-col no-underline"
        onClick={() =>
          trackEvent("click_proyecto", {
            project: project.slug,
            location: "card",
          })
        }
      >
        <div className="relative overflow-hidden rounded-[22px] bg-[#eef2f7]">
          <div className="aspect-[16/10] overflow-hidden">
            <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
              <ProjectSiteThumbnail project={project} />
            </div>
          </div>
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wide text-text backdrop-blur-sm">
            {project.category}
          </span>
        </div>
        <div className="flex flex-1 items-start justify-between gap-3 pt-4">
          <div className="min-w-0">
            <h3 className="font-display text-lg font-semibold tracking-tight text-text group-hover:text-primary">
              {project.name}
            </h3>
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-text-muted">
              {project.summary}
            </p>
          </div>
          <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-text transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
