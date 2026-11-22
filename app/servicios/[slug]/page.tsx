import { JsonLd } from "@/components/JsonLd";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { getServiceBySlug, services } from "@/data/services";
import { getBreadcrumbSchema } from "@/lib/schema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/servicios/${service.slug}` },
    openGraph: {
      title: `${service.seoTitle} | CodexPe`,
      description: service.seoDescription,
      url: `/servicios/${service.slug}`,
      type: "website",
    },
  };
}

async function ServicioDetalleContent({
  params,
}: PageProps<"/servicios/[slug]">) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Inicio", path: "/" },
          { name: "Servicios", path: "/servicios" },
          { name: service.title, path: `/servicios/${service.slug}` },
        ])}
      />
      <ServiceDetail service={service} />
    </>
  );
}

function ServicioDetalleFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-28 sm:px-6 lg:px-8">
      <div className="h-8 w-40 animate-pulse rounded bg-bg-alt" />
      <div className="mt-4 h-12 w-2/3 max-w-xl animate-pulse rounded bg-bg-alt" />
      <div className="mt-6 h-24 w-full max-w-2xl animate-pulse rounded bg-bg-alt" />
    </div>
  );
}

export default function ServicioDetallePage(
  props: PageProps<"/servicios/[slug]">,
) {
  return (
    <Suspense fallback={<ServicioDetalleFallback />}>
      <ServicioDetalleContent {...props} />
    </Suspense>
  );
}
