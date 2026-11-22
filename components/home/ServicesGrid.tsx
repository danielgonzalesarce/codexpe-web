import { ServiceVisual } from "@/components/icons/ServiceVisuals";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { services } from "@/data/services";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function ServicesGrid() {
  return (
    <section className="relative overflow-hidden bg-white section-y" id="servicios">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            index="01"
            eyebrow="Servicios"
            title={
              <>
                Páginas web, software, apps y{" "}
                <span className="text-accent">automatización</span>
              </>
            }
            description="Lo que construimos para negocios en Lima y el Perú: sitios a medida, sistemas, apps Android y flujos con IA."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-border bg-white shadow-[0_16px_40px_rgba(15,23,42,0.05)] transition-[box-shadow,border-color,transform] duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_28px_56px_rgba(10,102,255,0.12)]">
                <div
                  className="h-1 w-full bg-gradient-to-r from-primary to-[#3b82f6]"
                  aria-hidden="true"
                />
                <div className="relative flex items-center justify-center overflow-hidden border-b border-border bg-gradient-to-b from-[#e8f1ff] via-[#f5f8ff] to-white px-6 pt-7 pb-3">
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(ellipse at 50% 80%, rgba(10,102,255,0.16), transparent 62%)",
                    }}
                    aria-hidden="true"
                  />
                  <ServiceVisual
                    icon={service.icon}
                    className="relative transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <h3 className="font-display text-xl font-semibold text-text">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted md:text-[0.95rem]">
                    {service.short}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2 text-sm text-text">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/servicios/${service.slug}`}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                  >
                    Ver más
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
