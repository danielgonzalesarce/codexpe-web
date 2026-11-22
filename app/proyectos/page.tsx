import { ProjectFilter } from "@/components/projects/ProjectFilter";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getProjectCategories, projects } from "@/data/projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proyectos y Casos de Éxito",
  description:
    "Conoce los proyectos de desarrollo web, software y apps que hemos construido para negocios en Perú.",
  alternates: { canonical: "/proyectos" },
};

export default function ProyectosPage() {
  const categories = getProjectCategories();

  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-white">
        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 lg:px-8 lg:pb-20 lg:pt-32">
          <Reveal>
            <SectionTitle
              as="h1"
              eyebrow="Portafolio"
              title={
                <>
                  Proyectos que ya están{" "}
                  <span className="text-accent">en línea</span>
                </>
              }
              description="Trabajo real en páginas web, software a medida y apps. Filtra por categoría para ver lo más cercano a tu necesidad."
            />
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white section-y">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ProjectFilter projects={projects} categories={categories} />
        </div>
      </section>
    </>
  );
}
