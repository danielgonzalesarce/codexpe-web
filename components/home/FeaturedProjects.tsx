import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getFeaturedProjects, projects } from "@/data/projects";
import { ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";

const ProjectCarousel = dynamic(
  () =>
    import("@/components/projects/ProjectCarousel").then(
      (mod) => mod.ProjectCarousel,
    ),
  {
    loading: () => (
      <div
        className="min-h-[280px] animate-pulse rounded-[22px] border border-border bg-bg-alt sm:min-h-[360px] lg:min-h-[420px] lg:rounded-[28px]"
        aria-hidden="true"
      />
    ),
  },
);

export function FeaturedProjects() {
  const featured = getFeaturedProjects();
  const showcase = featured.length > 0 ? featured : projects.slice(0, 3);

  return (
    <section
      className="relative overflow-hidden bg-white section-y"
      id="proyectos"
    >
      <div className="relative mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6 lg:px-8">
        <div className="flex w-full min-w-0 flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="min-w-0">
            <SectionTitle
              index="03"
              eyebrow="Portafolio"
              title={
                <>
                  Proyectos que muestran cómo{" "}
                  <span className="text-accent">trabajamos</span>
                </>
              }
              description="Elige un caso, mira el producto y entra al detalle o al sitio en vivo."
            />
          </Reveal>

          <Reveal delay={0.05} className="shrink-0">
            <Button
              href="/proyectos"
              variant="secondary"
              className="w-full rounded-full border-border/90 bg-white px-5 sm:w-auto"
            >
              Ver portafolio completo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="mt-10 w-full min-w-0 md:mt-12">
          <ProjectCarousel projects={showcase} location="home_carousel" />
        </Reveal>
      </div>
    </section>
  );
}
