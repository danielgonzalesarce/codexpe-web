"use client";

import type { Project } from "@/data/projects";
import { ExternalLink, Maximize2, MonitorSmartphone } from "lucide-react";
import { useState } from "react";

type ProjectLivePreviewProps = {
  project: Project;
};

export function ProjectLivePreview({ project }: ProjectLivePreviewProps) {
  const [failed, setFailed] = useState(false);

  if (!project.liveUrl) return null;

  return (
    <div className="overflow-hidden rounded-[var(--radius-xl)] border border-border bg-[#f5f5f7] shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-white px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <MonitorSmartphone
            className="h-4 w-4 shrink-0 text-primary"
            aria-hidden="true"
          />
          <p className="truncate font-mono text-xs text-text-muted">
            {project.liveUrl.replace(/^https?:\/\//, "")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border px-3 text-sm font-medium text-text transition-colors hover:border-primary/30 hover:text-primary"
          >
            Abrir sitio
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-border text-text transition-colors hover:border-primary/30 hover:text-primary"
            aria-label={`Abrir ${project.name} en pantalla completa`}
          >
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="relative aspect-[16/10] w-full bg-white">
        {failed ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
            <p className="font-display text-lg font-semibold text-text">
              Vista previa bloqueada por el sitio
            </p>
            <p className="max-w-md text-sm text-text-muted">
              Algunos proyectos no permiten embeberse. Ábrelo en una pestaña
              nueva para navegarlo completo.
            </p>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-white hover:bg-primary-hover"
            >
              Ir al proyecto
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        ) : (
          <iframe
            title={`Vista previa de ${project.name}`}
            src={project.liveUrl}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  );
}
