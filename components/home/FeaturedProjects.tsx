import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getFeaturedProjects, projects } from "@/data/projects";
import { ArrowRight, Layers, Monitor, Server, Sparkles } from "lucide-react";
import dynamic from "next/dynamic";

const ProjectCarousel = dynamic(
  () =>
    import("@/components/projects/ProjectCarousel").then(
      (mod) => mod.ProjectCarousel,
    ),
  {
    loading: () => (
      <div
        className="min-h-[420px] animate-pulse rounded-[28px] border border-border bg-bg-alt"
        aria-hidden="true"
      />
    ),
  },
);

const craftSignals = [
  { icon: Sparkles, label: "Diseño" },
  { icon: Monitor, label: "Web y apps" },
  { icon: Server, label: "Sistemas" },
  { icon: Layers, label: "Publicación" },
] as const;

export function FeaturedProjects() {
  const featured = getFeaturedProjects();
  const showcase = featured.length > 0 ? featured : projects.slice(0, 3);

  return (
    <section
      className="relative overflow-hidden bg-white section-y"
      id="proyectos"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_auto] lg:items-end lg:gap-12">
          <Reveal>
            <SectionTitle
              index="02"
              eyebrow="Portafolio"
              title={
                <>
                  Proyectos que muestran cómo{" "}
                  <span className="text-accent">trabajamos</span>
                </>
              }
              description="Páginas web, software a medida y apps reales. Cada caso tiene stack definido y puedes revisarlo en detalle o verlo en vivo."
            />

            <ul className="mt-7 flex flex-wrap gap-2.5">
              {craftSignals.map((item) => (
                <li
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary-soft/70 px-3.5 py-1.5 text-xs font-medium text-primary md:text-[13px]"
                >
                  <item.icon
                    className="h-3.5 w-3.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  {item.label}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.05} className="lg:justify-self-end lg:pb-1">
            <Button
              href="/proyectos"
              variant="secondary"
              className="rounded-full border-border/90 bg-white px-5 shadow-xs"
            >
              Ver portafolio completo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="mt-12 md:mt-16">
          <ProjectCarousel projects={showcase} location="home_carousel" />
        </Reveal>
      </div>
    </section>
  );
}
