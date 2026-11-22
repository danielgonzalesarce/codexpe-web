"use client";

import { TechBadgeList } from "@/components/icons/TechBadge";
import { ProjectDevices } from "@/components/projects/ProjectDevices";
import { Button } from "@/components/ui/Button";
import type { Project } from "@/data/projects";
import { trackEvent } from "@/lib/analytics";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import { useCallback, useState } from "react";

type ProjectCarouselProps = {
  projects: Project[];
  location?: string;
};

export function ProjectCarousel({
  projects,
  location = "carousel",
}: ProjectCarouselProps) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const count = projects.length;

  const go = useCallback(
    (direction: -1 | 1) => {
      if (count === 0) return;
      setIndex((current) => (current + direction + count) % count);
    },
    [count],
  );

  if (count === 0) return null;

  const project = projects[index];

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carrusel"
      aria-label="Proyectos destacados"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(-1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          go(1);
        }
      }}
    >
      <div className="overflow-hidden rounded-[28px] border border-border bg-white shadow-[0_28px_64px_rgba(10,102,255,0.08)] md:rounded-[32px]">
        <div className="h-1 w-full bg-gradient-to-r from-primary to-[#3b82f6]" aria-hidden="true" />
        <div className="grid lg:grid-cols-[1.2fr_0.9fr]">
          <div className="relative overflow-hidden bg-gradient-to-br from-[#e8f1ff] via-[#f8fafc] to-white px-4 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
            <div
              className="pointer-events-none absolute inset-0 opacity-80"
              style={{
                background:
                  "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(10,102,255,0.16), transparent 62%)",
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, rgba(148,163,184,0.35) 1px, transparent 0)",
                backgroundSize: "22px 22px",
                maskImage:
                  "linear-gradient(180deg, rgba(0,0,0,0.55), transparent 85%)",
              }}
              aria-hidden="true"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={project.slug}
                initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -12, scale: 0.99 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <ProjectDevices project={project} priority={index === 0} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Copy */}
          <div className="flex flex-col justify-between border-t border-border/70 p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10 xl:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${project.slug}-copy`}
                initial={reduceMotion ? false : { opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, x: -10 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="inline-flex w-fit items-center rounded-full bg-primary-soft px-2.5 py-1 font-mono text-[11px] font-medium text-primary">
                  {project.category}
                </span>

                <h3 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-tight text-text">
                  {project.name}
                </h3>

                <p className="mt-4 max-w-md text-base leading-relaxed text-text-muted md:text-[1.05rem]">
                  {project.summary}
                </p>

                <div className="mt-6">
                  <p className="mb-2.5 text-[11px] font-semibold tracking-[0.14em] text-text-muted uppercase">
                    Stack
                  </p>
                  <TechBadgeList items={project.tech} />
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button
                    href={`/proyectos/${project.slug}`}
                    className="rounded-full px-5 shadow-glow"
                    onClick={() =>
                      trackEvent("click_proyecto", {
                        project: project.slug,
                        location,
                      })
                    }
                  >
                    Ver caso
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  {project.liveUrl ? (
                    <Button
                      href={project.liveUrl}
                      variant="secondary"
                      className="rounded-full bg-white px-5"
                    >
                      Ver en vivo
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  ) : null}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-3">
                <p className="font-mono text-xs font-medium text-text-muted">
                  {String(index + 1).padStart(2, "0")}
                  <span className="mx-1 text-border-strong">/</span>
                  {String(count).padStart(2, "0")}
                </p>
                <div
                  className="flex gap-1.5"
                  role="tablist"
                  aria-label="Seleccionar proyecto"
                >
                  {projects.map((item, i) => (
                    <button
                      key={item.slug}
                      type="button"
                      role="tab"
                      aria-selected={i === index}
                      aria-label={item.name}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === index
                          ? "w-7 bg-primary"
                          : "w-2.5 bg-border hover:bg-border-strong"
                      }`}
                      onClick={() => setIndex(i)}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border bg-white text-text shadow-xs transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary"
                  aria-label="Proyecto anterior"
                  onClick={() => go(-1)}
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-primary/20 bg-primary text-white shadow-glow transition-colors hover:bg-primary-hover"
                  aria-label="Proyecto siguiente"
                  onClick={() => go(1)}
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
