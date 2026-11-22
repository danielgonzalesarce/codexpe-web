import type { Project } from "@/data/projects";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

type ProjectNavProps = {
  prev: Project | null;
  next: Project | null;
};

export function ProjectNav({ prev, next }: ProjectNavProps) {
  if (!prev && !next) return null;

  return (
    <nav
      className="border-t border-border bg-white"
      aria-label="Navegación entre proyectos"
    >
      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-10 sm:px-6 md:grid-cols-2 lg:px-8">
        {prev ? (
          <Link
            href={`/proyectos/${prev.slug}`}
            className="group flex items-start gap-3 rounded-[22px] border border-border/90 bg-white p-5 shadow-[0_12px_32px_rgba(15,23,42,0.03)] transition-colors hover:border-primary/25 md:p-6"
          >
            <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-text transition-colors group-hover:border-primary/30 group-hover:text-primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-mono text-[11px] tracking-[0.1em] text-text-muted">
                Anterior
              </span>
              <span className="mt-1 block font-display text-lg font-semibold tracking-tight text-text">
                {prev.name}
              </span>
              <span className="mt-1 block text-sm text-text-muted">
                {prev.category}
              </span>
            </span>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            href={`/proyectos/${next.slug}`}
            className="group flex items-start justify-end gap-3 rounded-[22px] border border-border/90 bg-white p-5 text-right shadow-[0_12px_32px_rgba(15,23,42,0.03)] transition-colors hover:border-primary/25 md:ml-auto md:p-6"
          >
            <span>
              <span className="block font-mono text-[11px] tracking-[0.1em] text-text-muted">
                Siguiente
              </span>
              <span className="mt-1 block font-display text-lg font-semibold tracking-tight text-text">
                {next.name}
              </span>
              <span className="mt-1 block text-sm text-text-muted">
                {next.category}
              </span>
            </span>
            <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-text transition-colors group-hover:border-primary/30 group-hover:text-primary">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        ) : null}
      </div>
    </nav>
  );
}
