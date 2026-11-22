import { TechBadgeList } from "@/components/icons/TechBadge";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectFrame } from "@/components/projects/ProjectFrame";
import { ProjectLivePreview } from "@/components/projects/ProjectLivePreview";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { Project } from "@/data/projects";
import { getRelatedProjects } from "@/data/projects";
import {
  ArrowRight,
  ExternalLink,
  Lightbulb,
  Rocket,
  Target,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

type CaseStudyProps = {
  project: Project;
};

type StoryCard = {
  step: string;
  title: string;
  body: string;
  icon: LucideIcon;
  accent: string;
};

export function CaseStudy({ project }: CaseStudyProps) {
  const related = getRelatedProjects(project.category, project.slug, 3);

  const storyCards: StoryCard[] = [
    project.challenge
      ? {
          step: "01",
          title: "El reto",
          body: project.challenge,
          icon: Target,
          accent: "from-primary/18 via-primary/5 to-transparent",
        }
      : null,
    project.solution
      ? {
          step: "02",
          title: "La solución",
          body: project.solution,
          icon: Lightbulb,
          accent: "from-sky-400/20 via-primary/5 to-transparent",
        }
      : null,
    {
      step: "03",
      title: project.result ? "Resultado" : "En vivo",
      body: project.result
        ? project.result
        : "Proyecto publicado. Puedes navegarlo arriba o abrirlo en una pestaña nueva.",
      icon: Rocket,
      accent: "from-blue-500/15 via-primary/5 to-transparent",
    },
  ].filter(Boolean) as StoryCard[];

  return (
    <article>
      <section className="relative overflow-hidden border-b border-border bg-white">
        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 lg:px-8 lg:pb-20 lg:pt-32">
          <Reveal>
            <Link
              href="/proyectos"
              className="text-sm font-medium text-text-muted transition-colors hover:text-primary"
            >
              ← Volver a proyectos
            </Link>
            <div className="mt-5">
              <Badge>{project.category}</Badge>
            </div>
            <h1 className="mt-4 font-display text-[clamp(2.15rem,5vw,3.35rem)] font-bold tracking-tight text-text">
              {project.name}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted md:text-lg">
              {project.summary}
            </p>
            <TechBadgeList items={project.tech} className="mt-6" />
            {project.liveUrl ? (
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={project.liveUrl} className="rounded-full px-5 shadow-glow">
                  Ver sitio en vivo
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  href="/contacto"
                  variant="secondary"
                  className="rounded-full bg-white px-5"
                >
                  Quiero uno similar
                </Button>
              </div>
            ) : null}
          </Reveal>

          {project.liveUrl ? (
            <Reveal className="mt-10">
              <div className="overflow-hidden rounded-[24px] border border-border/90 bg-white p-3 shadow-[0_24px_64px_rgba(15,23,42,0.06)] sm:p-4 md:rounded-[28px]">
                <ProjectLivePreview project={project} />
              </div>
            </Reveal>
          ) : (
            <Reveal className="mt-10">
              <div
                className={`overflow-hidden rounded-[24px] border border-border/90 bg-[linear-gradient(160deg,#eef2f7_0%,#f8fafc_50%,#ffffff_100%)] shadow-[0_24px_64px_rgba(15,23,42,0.06)] md:rounded-[28px] ${
                  project.category.toLowerCase().includes("app")
                    ? "flex justify-center px-6 py-10"
                    : "p-4 md:p-6"
                }`}
              >
                <ProjectFrame project={project} />
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="relative overflow-hidden bg-white section-y">

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="mb-3 font-mono text-xs font-medium tracking-[0.14em] text-primary md:text-sm">
              Caso
            </p>
            <h2 className="max-w-xl font-display text-[clamp(1.65rem,3.5vw,2.25rem)] font-bold tracking-tight text-text">
              Del problema a la{" "}
              <span className="text-accent">entrega</span>
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-5 md:mt-10 md:grid-cols-3 lg:gap-6">
            {storyCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.step} delay={index * 0.05}>
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-border/80 bg-white p-6 shadow-[0_18px_48px_rgba(15,23,42,0.06)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_28px_64px_rgba(10,102,255,0.12)] md:p-7">
                    <div
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${card.accent} opacity-80 transition-opacity duration-300 group-hover:opacity-100`}
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/[0.06] blur-2xl transition-transform duration-500 group-hover:scale-125"
                      aria-hidden="true"
                    />
                    <span
                      className="pointer-events-none absolute -bottom-3 -right-1 font-display text-[5rem] font-bold leading-none tracking-tight text-primary/[0.06] transition-colors duration-300 group-hover:text-primary/[0.1]"
                      aria-hidden="true"
                    >
                      {card.step}
                    </span>

                    <div className="relative flex items-start justify-between gap-3">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-[#3b82f6] text-white shadow-[0_12px_28px_rgba(10,102,255,0.28)] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-[-3deg]">
                        <Icon
                          className="h-5 w-5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="rounded-full border border-primary/15 bg-white/80 px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.12em] text-primary backdrop-blur-sm">
                        {card.step}
                      </span>
                    </div>

                    <h3 className="relative mt-6 font-display text-xl font-semibold tracking-tight text-text">
                      {card.title}
                    </h3>
                    <p className="relative mt-3 flex-1 text-sm leading-relaxed text-text-muted md:text-[0.95rem]">
                      {card.body}
                    </p>

                    <div
                      className="relative mt-6 h-1 w-12 rounded-full bg-primary/25 transition-all duration-300 group-hover:w-20 group-hover:bg-primary"
                      aria-hidden="true"
                    />
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="relative overflow-hidden bg-white section-y">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <p className="mb-3 font-mono text-xs font-medium tracking-[0.14em] text-primary md:text-sm">
                Más trabajo
              </p>
              <h2 className="font-display text-[clamp(1.5rem,3vw,2.15rem)] font-bold tracking-tight text-text">
                Proyectos relacionados
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProjectCard key={item.slug} project={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="relative overflow-hidden bg-dark py-16 md:py-20">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(10,102,255,0.28),transparent_55%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Reveal>
            <h2 className="font-display text-[clamp(1.65rem,4vw,2.35rem)] font-bold text-white">
              ¿Quieres un proyecto similar?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-dark-muted md:text-lg">
              Cuéntanos tu idea y te enviamos una propuesta con alcance y tiempos.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href="/contacto" size="lg" className="rounded-xl px-6 shadow-glow">
                Solicitar cotización
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href="/proyectos"
                variant="dark"
                size="lg"
                className="rounded-xl px-6"
              >
                Ver más proyectos
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </article>
  );
}
