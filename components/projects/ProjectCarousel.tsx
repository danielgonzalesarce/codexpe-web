"use client";

import { ProjectDevices } from "@/components/projects/ProjectDevices";
import { Button } from "@/components/ui/Button";
import type { Project } from "@/data/projects";
import { trackEvent } from "@/lib/analytics";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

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
  const [paused, setPaused] = useState(false);
  const count = projects.length;

  const goTo = useCallback(
    (next: number) => {
      if (count === 0) return;
      setIndex((next + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (reduceMotion || paused || count < 2) return;
    const timer = window.setInterval(() => goTo(index + 1), 7000);
    return () => window.clearInterval(timer);
  }, [count, goTo, index, paused, reduceMotion]);

  if (count === 0) return null;

  const project = projects[index];

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carrusel"
      aria-label="Proyectos destacados"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="grid min-w-0 items-stretch gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12">
        <div className="order-2 flex min-w-0 flex-col justify-between lg:order-1">
          <ul className="divide-y divide-border border-y border-border">
            {projects.map((item, i) => {
              const selected = i === index;
              return (
                <li key={item.slug}>
                  <button
                    type="button"
                    className={`flex w-full min-w-0 items-baseline gap-4 py-4 text-left transition-colors ${
                      selected ? "text-text" : "text-text-muted hover:text-text"
                    }`}
                    aria-current={selected ? "true" : undefined}
                    onClick={() => goTo(i)}
                  >
                    <span
                      className={`font-mono text-[11px] tracking-[0.14em] ${
                        selected ? "text-primary" : "text-text-muted"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block truncate font-display text-lg font-semibold tracking-tight md:text-xl ${
                          selected ? "text-text" : ""
                        }`}
                      >
                        {item.name}
                      </span>
                      <span className="mt-0.5 block text-[13px]">{item.category}</span>
                    </span>
                    {selected ? (
                      <span className="hidden h-px w-8 bg-primary sm:block" aria-hidden="true" />
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>

          <AnimatePresence mode="wait">
            <motion.div
              key={project.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="pt-8"
            >
              <p className="max-w-md text-sm leading-relaxed text-text-muted md:text-base">
                {project.summary}
              </p>
              <p className="mt-3 font-mono text-[11px] tracking-wide text-text-muted">
                {project.tech.slice(0, 4).join("  ·  ")}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  href={`/proyectos/${project.slug}`}
                  className="rounded-full px-5"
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
                    className="rounded-full px-5"
                  >
                    Ver en vivo
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </Button>
                ) : null}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative order-1 min-w-0 overflow-hidden rounded-[22px] bg-[#eef2f7] px-2 py-6 sm:rounded-[28px] sm:px-6 sm:py-10 lg:order-2 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={project.slug}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectDevices project={project} priority={index === 0} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
