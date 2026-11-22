import { TechStackPanel } from "@/components/icons/TechStackPanel";
import { ServiceVisual } from "@/components/icons/ServiceVisuals";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/data/process";
import { projects } from "@/data/projects";
import type { Service } from "@/data/services";
import {
  ArrowRight,
  Check,
  Code2,
  FileCheck2,
  Lightbulb,
  PenTool,
  Rocket,
} from "lucide-react";
import Link from "next/link";

type ServiceDetailProps = {
  service: Service;
};

const stepIcons = [Lightbulb, FileCheck2, PenTool, Code2, Rocket] as const;

export function ServiceDetail({ service }: ServiceDetailProps) {
  const relatedProjects = projects
    .filter((project) => service.categoryMatch.includes(project.category))
    .slice(0, 3);

  return (
    <article>
      <section className="relative overflow-hidden border-b border-border bg-white">
        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 lg:px-8 lg:pb-20 lg:pt-32">
          <div className="overflow-hidden rounded-[28px] border border-border/90 bg-white shadow-[0_24px_64px_rgba(15,23,42,0.06)] md:rounded-[32px]">
            <div className="grid items-center lg:grid-cols-[1.15fr_0.85fr]">
              <Reveal className="border-b border-border/70 p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-10 xl:p-12">
                <Link
                  href="/servicios"
                  className="text-sm font-medium text-text-muted transition-colors hover:text-primary"
                >
                  ← Volver a servicios
                </Link>
                <p className="mt-5 font-mono text-xs font-medium tracking-[0.14em] text-primary md:text-sm">
                  Servicio
                </p>
                <h1 className="mt-3 max-w-xl font-display text-[clamp(1.9rem,4.5vw,3rem)] font-bold tracking-tight text-text">
                  {service.detailH1}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-text-muted md:text-lg">
                  {service.description}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    href={`/contacto?servicio=${service.slug}`}
                    className="rounded-full px-5 shadow-glow"
                  >
                    Solicitar cotización
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button
                    href="/proyectos"
                    variant="secondary"
                    className="rounded-full bg-white px-5"
                  >
                    Ver proyectos
                  </Button>
                </div>
              </Reveal>

              <Reveal
                delay={0.05}
                className="relative flex items-center justify-center bg-[linear-gradient(160deg,#eef2f7_0%,#f8fafc_50%,#ffffff_100%)] px-6 py-10 sm:py-12"
              >
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 65% 55% at 50% 45%, rgba(10,102,255,0.08), transparent 65%)",
                  }}
                  aria-hidden="true"
                />
                <ServiceVisual
                  icon={service.icon}
                  className="relative max-w-[260px] sm:max-w-[300px]"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white section-y">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
            <Reveal>
              <div className="h-full rounded-[24px] border border-border/90 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.04)] md:p-8">
                <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-primary">
                  Alcance
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-text md:text-2xl">
                  Qué incluye
                </h2>
                <ul className="mt-6 space-y-4">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-text">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="pt-0.5 text-sm leading-relaxed md:text-base">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="h-full rounded-[24px] border border-border/90 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.04)] md:p-8">
                <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-primary">
                  Resultado
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-text md:text-2xl">
                  Entregables
                </h2>
                <ul className="mt-6 space-y-3">
                  {service.deliverables.map((item, index) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-[16px] border border-border/80 bg-[#f8fafc] px-4 py-3.5"
                    >
                      <span className="font-mono text-[11px] font-medium text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm leading-relaxed text-text md:text-[0.95rem]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white section-y">
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <Reveal>
              <p className="mb-3 font-mono text-xs font-medium tracking-[0.14em] text-primary md:text-sm">
                Stack
              </p>
              <h2 className="font-display text-[clamp(1.65rem,3.5vw,2.25rem)] font-bold tracking-tight text-text">
                Tecnologías de este servicio
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-text-muted md:text-base">
                Herramientas que usamos en producción para entregar velocidad,
                seguridad y mantenimiento claro.
              </p>
              <div className="mt-8">
                <TechStackPanel items={service.tech} />
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <p className="mb-3 font-mono text-xs font-medium tracking-[0.14em] text-primary md:text-sm">
                Proceso
              </p>
              <h2 className="font-display text-[clamp(1.65rem,3.5vw,2.25rem)] font-bold tracking-tight text-text">
                Cómo lo entregamos
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-text-muted md:text-base">
                Mismo camino en cada proyecto: alcance claro, avances visibles y
                lanzamiento acompañado.
              </p>

              <ol className="relative mt-8 space-y-3">
                <div
                  className="absolute bottom-5 left-[1.35rem] top-5 w-px bg-gradient-to-b from-primary/40 via-border to-transparent"
                  aria-hidden="true"
                />
                {processSteps.map((step, index) => {
                  const Icon = stepIcons[index] ?? Code2;
                  return (
                    <li key={step.step} className="relative flex gap-4">
                      <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border bg-white text-primary shadow-[0_10px_24px_rgba(15,23,42,0.06)]">
                        <Icon
                          className="h-4 w-4"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                      <div className="flex-1 rounded-[18px] border border-border/90 bg-white px-4 py-3.5 shadow-[0_10px_28px_rgba(15,23,42,0.03)] sm:px-5">
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-primary">
                            {String(step.step).padStart(2, "0")}
                          </span>
                          <h3 className="font-display text-base font-semibold tracking-tight text-text">
                            {step.title}
                          </h3>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-text-muted">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      {relatedProjects.length > 0 ? (
        <section className="bg-white section-y">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <p className="mb-3 font-mono text-xs font-medium tracking-[0.14em] text-primary md:text-sm">
                Portafolio
              </p>
              <h2 className="font-display text-[clamp(1.5rem,3vw,2.15rem)] font-bold tracking-tight text-text">
                Proyectos relacionados
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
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
              ¿Este servicio encaja con lo que necesitas?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-dark-muted md:text-lg">
              Escríbenos y armamos una propuesta con alcance, tiempos y siguiente
              paso.
            </p>
            <div className="mt-8 flex justify-center">
              <Button
                href={`/contacto?servicio=${service.slug}`}
                size="lg"
                className="rounded-xl px-6 shadow-glow"
              >
                Cotizar este servicio
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </article>
  );
}
