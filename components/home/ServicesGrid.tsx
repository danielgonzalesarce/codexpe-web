import { ServiceVisual } from "@/components/icons/ServiceVisuals";
import { AmbientGlow } from "@/components/ui/AmbientGlow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { services } from "@/data/services";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function ServicesGrid() {
  return (
    <section className="relative overflow-hidden bg-white section-y" id="servicios">
      <AmbientGlow />
      <div className="relative mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            index="02"
            eyebrow="Servicios"
            title={
              <>
                Lo que construimos para tu{" "}
                <span className="text-accent">negocio</span>
              </>
            }
            description="Cuatro caminos claros. El detalle y el alcance se confirman en la propuesta."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.05}>
              <Link
                href={`/servicios/${service.slug}`}
                className="block-live group flex h-full flex-col overflow-hidden rounded-[24px] border border-border bg-white no-underline"
              >
                <span className="relative flex items-center justify-center bg-[linear-gradient(180deg,#eef4ff_0%,#ffffff_100%)] px-6 pt-8 pb-2">
                  <ServiceVisual
                    icon={service.icon}
                    className="relative max-w-[140px] transition-transform duration-300 group-hover:scale-[1.04] sm:max-w-[180px]"
                  />
                </span>
                <span className="flex flex-1 flex-col p-6 pt-4">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-text">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">
                    {service.short}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Ver servicio
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
