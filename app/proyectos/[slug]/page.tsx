import { JsonLd } from "@/components/JsonLd";
import { CaseStudy } from "@/components/projects/CaseStudy";
import { getProjectBySlug, projects } from "@/data/projects";
import { getBreadcrumbSchema, getProjectSchema } from "@/lib/schema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/proyectos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/proyectos/${project.slug}` },
    openGraph: {
      title: `${project.name} | CodexPe`,
      description: project.summary,
      type: "article",
      url: `/proyectos/${project.slug}`,
      ...(project.image
        ? { images: [{ url: project.image, alt: project.name }] }
        : {}),
    },
  };
}

async function ProyectoDetalleContent({
  params,
}: PageProps<"/proyectos/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: "Inicio", path: "/" },
            { name: "Proyectos", path: "/proyectos" },
            { name: project.name, path: `/proyectos/${project.slug}` },
          ]),
          getProjectSchema({
            name: project.name,
            summary: project.summary,
            slug: project.slug,
            tech: project.tech,
            image: project.image || undefined,
          }),
        ]}
      />
      <CaseStudy project={project} />
    </>
  );
}

function ProyectoDetalleFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-28 sm:px-6 lg:px-8">
      <div className="h-8 w-40 animate-pulse rounded bg-bg-alt" />
      <div className="mt-4 h-12 w-2/3 max-w-xl animate-pulse rounded bg-bg-alt" />
      <div className="mt-6 h-64 w-full animate-pulse rounded-2xl bg-bg-alt" />
    </div>
  );
}

export default function ProyectoDetallePage(
  props: PageProps<"/proyectos/[slug]">,
) {
  return (
    <Suspense fallback={<ProyectoDetalleFallback />}>
      <ProyectoDetalleContent {...props} />
    </Suspense>
  );
}
