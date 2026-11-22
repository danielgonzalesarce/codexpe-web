import type { Project } from "@/data/projects";

type PreviewVariant = "desktop" | "mobile";

/**
 * Imagen de la primera sección (hero) del sitio en vivo.
 * Prioridad: captura local → screenshot remoto del liveUrl.
 */
export function getProjectPreviewSrc(
  project: Project,
  variant: PreviewVariant = "desktop",
): string | null {
  if (project.image) return project.image;
  if (!project.liveUrl) return null;

  const url = encodeURIComponent(project.liveUrl);
  if (variant === "mobile") {
    return `https://s0.wp.com/mshots/v1/${url}?w=390&h=844`;
  }
  return `https://s0.wp.com/mshots/v1/${url}?w=1400&h=900`;
}
