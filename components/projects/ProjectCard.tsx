"use client";

import { TechBadgeList } from "@/components/icons/TechBadge";
import { ProjectSiteThumbnail } from "@/components/projects/ProjectSiteThumbnail";
import type { Project } from "@/data/projects";
import { trackEvent } from "@/lib/analytics";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const host = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : null;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-border bg-white shadow-[0_16px_40px_rgba(15,23,42,0.05)] transition-[box-shadow,border-color,transform] duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[0_28px_56px_rgba(10,102,255,0.12)]">
      <div
        className="h-1 w-full bg-gradient-to-r from-primary to-[#3b82f6]"
        aria-hidden="true"
      />
      <Link
        href={`/proyectos/${project.slug}`}
        className="block"
        onClick={() =>
          trackEvent("click_proyecto", {
            project: project.slug,
            location: "card",
          })
        }
      >
        <div className="overflow-hidden border-b border-border bg-gradient-to-br from-[#e8f1ff] via-[#f8fafc] to-white">
          <div className="flex items-center gap-1.5 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-[#FF5F57]" aria-hidden="true" />
            <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" aria-hidden="true" />
            <span className="h-2 w-2 rounded-full bg-[#28C840]" aria-hidden="true" />
            {host ? (
              <span className="ml-1 truncate font-mono text-[9px] text-text-muted">
                {host}
              </span>
            ) : null}
          </div>
          <div className="aspect-[16/10]">
            <ProjectSiteThumbnail project={project} />
          </div>
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <span className="inline-flex w-fit items-center rounded-full bg-primary-soft px-2.5 py-1 font-mono text-[11px] font-medium text-primary">
          {project.category}
        </span>
        <h3 className="mt-3 font-display text-lg font-semibold text-text">
          <Link
            href={`/proyectos/${project.slug}`}
            className="transition-colors hover:text-primary"
            onClick={() =>
              trackEvent("click_proyecto", {
                project: project.slug,
                location: "card_title",
              })
            }
          >
            {project.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-text-muted">
          {project.summary}
        </p>
        <TechBadgeList
          items={project.tech.slice(0, 4)}
          size="sm"
          className="mt-4"
        />
        <div className="mt-5 flex items-center justify-between gap-3">
          <Link
            href={`/proyectos/${project.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary"
            onClick={() =>
              trackEvent("click_proyecto", {
                project: project.slug,
                location: "card_link",
              })
            }
          >
            Ver caso
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          {project.liveUrl ? (
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-wide text-success">
              <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
              En línea
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
