import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { plans } from "@/data/plans";
import { ArrowRight, Check } from "lucide-react";

export function Plans() {
  return (
    <section
      className="relative overflow-hidden bg-white section-y"
      id="planes"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            index="05"
            eyebrow="Planes"
            align="center"
            className="mx-auto"
            title={
              <>
                Empieza con el alcance que{" "}
                <span className="text-accent">necesitas</span>
              </>
            }
            description="Los proyectos parten desde S/ 500. Esta es una guía de lo que incluye cada camino; el precio final se confirma en la propuesta."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 md:items-stretch lg:mt-14 lg:gap-6 xl:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal key={plan.slug} delay={index * 0.05}>
              <article
                className={`relative flex h-full flex-col overflow-hidden rounded-[24px] border bg-white p-6 pt-7 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 md:p-8 md:pt-9 ${
                  plan.highlighted
                    ? "border-primary/40 shadow-[0_28px_64px_rgba(10,102,255,0.14)] ring-1 ring-primary/15"
                    : "border-border shadow-[0_16px_40px_rgba(15,23,42,0.05)] hover:border-primary/25 hover:shadow-[0_24px_56px_rgba(10,102,255,0.1)]"
                }`}
              >
                <div
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-[#3b82f6]"
                  aria-hidden="true"
                />
                {plan.highlighted ? (
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[radial-gradient(ellipse_at_top,rgba(10,102,255,0.12),transparent_70%)]"
                    aria-hidden="true"
                  />
                ) : null}

                {plan.badge ? (
                  <div className="absolute -top-3 left-6 z-10">
                    <Badge tone="primary">{plan.badge}</Badge>
                  </div>
                ) : null}

                <div className="relative">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-text md:text-[1.35rem]">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {plan.description}
                  </p>
                  <p className="mt-6 font-display text-[1.65rem] font-bold tracking-tight text-text">
                    {plan.priceFrom === null
                      ? "Cotiza tu proyecto"
                      : `Desde S/ ${plan.priceFrom.toLocaleString("es-PE")}`}
                  </p>
                </div>

                <ul className="relative mt-7 flex-1 space-y-3.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5 text-sm text-text">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                        <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  href={`/contacto?plan=${plan.slug}`}
                  className={`relative mt-8 w-full rounded-xl ${
                    plan.highlighted ? "shadow-glow" : ""
                  }`}
                  variant={plan.highlighted ? "primary" : "secondary"}
                >
                  Solicitar cotización
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
