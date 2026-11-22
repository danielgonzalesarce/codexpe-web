import { ServiceVisual } from "@/components/icons/ServiceVisuals";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { services } from "@/data/services";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Servicios de Desarrollo Web y Software",
  description:
    "Páginas web corporativas, software a medida, apps Android y automatización con IA. Cotiza tu proyecto en Lima, Perú.",
  alternates: { canonical: "/servicios" },
};

export default function ServiciosPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-white">
        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 lg:px-8 lg:pb-20 lg:pt-32">
          <Reveal>
            <SectionTitle
              as="h1"
              eyebrow="Servicios"
              title={
                <>
                  Páginas web, software, apps y{" "}
                  <span className="text-accent">automatización</span>
                </>
              }
              description="Ayudamos a negocios en Perú a tener presencia digital clara, sistemas que ordenan su operación y automatizaciones que ahorran tiempo."
            />
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white section-y">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:gap-7 lg:px-8">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.04}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-border/90 bg-white shadow-[0_16px_40px_rgba(15,23,42,0.04)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_24px_56px_rgba(15,23,42,0.08)]">
                <div className="relative flex items-center justify-center overflow-hidden border-b border-border/80 bg-[linear-gradient(160deg,#eef2f7_0%,#f8fafc_55%,#ffffff_100%)] px-6 pt-8 pb-4">
                  <div
                    className="pointer-events-none absolute inset-0 opacity-70"
                    style={{
                      background:
                        "radial-gradient(ellipse at 50% 80%, rgba(10,102,255,0.08), transparent 60%)",
                    }}
                    aria-hidden="true"
                  />
                  <ServiceVisual
                    icon={service.icon}
                    className="relative transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-text">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-text-muted md:text-base">
                    {service.short}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5 text-sm text-text">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/servicios/${service.slug}`}
                    className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                  >
                    Ver detalle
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
      </section>

      <section className="relative overflow-hidden bg-dark py-16 md:py-20">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(10,102,255,0.28),transparent_55%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Reveal>
            <h2 className="font-display text-[clamp(1.65rem,4vw,2.35rem)] font-bold text-white">
              ¿No estás seguro de qué servicio necesitas?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-dark-muted md:text-lg">
              Cuéntanos tu caso y te orientamos con una propuesta clara.
            </p>
            <div className="mt-8 flex justify-center">
              <Button href="/contacto" size="lg" className="rounded-xl px-6 shadow-glow">
                Cotizar proyecto
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
