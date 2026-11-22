"use client";

import { getProjectPreviewSrc } from "@/lib/project-preview";
import type { Project } from "@/data/projects";
import Image from "next/image";
import { useState } from "react";

type ProjectSiteThumbnailProps = {
  project: Project;
  className?: string;
  priority?: boolean;
  variant?: "desktop" | "mobile";
};

/**
 * Muestra la primera sección real del sitio (screenshot del hero).
 * Si falla la imagen remota, usa iframe escalado como respaldo.
 */
export function ProjectSiteThumbnail({
  project,
  className = "",
  priority = false,
  variant = "desktop",
}: ProjectSiteThumbnailProps) {
  const previewSrc = getProjectPreviewSrc(project, variant);
  const [imgFailed, setImgFailed] = useState(false);
  const isMobile = variant === "mobile";

  if (project.image && !imgFailed) {
    return (
      <Image
        src={project.image}
        alt={`Primera sección de ${project.name}`}
        width={isMobile ? 390 : 1400}
        height={isMobile ? 844 : 900}
        className={`h-full w-full object-cover object-top ${className}`}
        priority={priority}
        onError={() => setImgFailed(true)}
      />
    );
  }

  if (previewSrc && !imgFailed) {
    return (
      <Image
        src={previewSrc}
        alt={`Primera sección de ${project.name}`}
        width={isMobile ? 390 : 1400}
        height={isMobile ? 844 : 900}
        className={`h-full w-full object-cover object-top ${className}`}
        priority={priority}
        unoptimized
        onError={() => setImgFailed(true)}
      />
    );
  }

  if (project.liveUrl) {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-bg-alt ${className}`}>
        <iframe
          title={`Vista de ${project.name}`}
          src={project.liveUrl}
          className="pointer-events-none absolute left-0 top-0 origin-top-left border-0"
          style={
            isMobile
              ? { width: 390, height: 844, transform: "scale(0.36)" }
              : { width: 1280, height: 800, transform: "scale(0.42)" }
          }
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex h-full w-full items-center justify-center bg-primary-soft ${className}`}
    >
      <span className="font-display text-sm font-semibold text-primary">
        {project.name}
      </span>
    </div>
  );
}
