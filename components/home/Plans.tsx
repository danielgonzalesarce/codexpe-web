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
      <div className="relative mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            index="06"
            eyebrow="Planes"
            align="center"
            className="mx-auto"
            title={
              <>
                Empieza con el alcance que{" "}
                <span className="text-accent">necesitas</span>
              </>
            }
            description="Los proyectos parten desde S/ 500. El precio final se confirma en la propuesta."
          />
        </Reveal>

        <div className="mt-12 grid min-w-0 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {plans.map((plan, index) => (
            <Reveal
              key={plan.slug}
              delay={index * 0.06}
              className="flex h-full min-w-0 md:max-lg:last:col-span-2"
            >
              <article
                className={`relative flex h-full min-w-0 w-full flex-col overflow-hidden rounded-[28px] p-6 sm:p-7 ${
                  plan.highlighted
                    ? "bg-dark text-white shadow-[0_28px_64px_rgba(10,18,32,0.22)] lg:-translate-y-2"
                    : "border border-border bg-white shadow-[0_12px_32px_rgba(15,23,42,0.05)]"
                }`}
              >
                {plan.badge ? (
                  <p
                    className={`mb-4 inline-flex w-fit rounded-full px-3 py-1 font-mono text-[11px] font-medium tracking-[0.12em] ${
                      plan.highlighted
                        ? "bg-primary text-white"
                        : "bg-primary-soft text-primary"
                    }`}
                  >
                    {plan.badge}
                  </p>
                ) : (
                  <p className="mb-4 h-7" aria-hidden="true" />
                )}

                <h3
                  className={`font-display text-2xl font-semibold tracking-tight ${
                    plan.highlighted ? "text-white" : "text-text"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    plan.highlighted ? "text-dark-muted" : "text-text-muted"
                  }`}
                >
                  {plan.description}
                </p>

                <p
                  className={`mt-6 font-display text-[1.75rem] font-bold tracking-tight ${
                    plan.highlighted ? "text-white" : "text-text"
                  }`}
                >
                  {plan.priceFrom === null
                    ? "A cotizar"
                    : `Desde S/ ${plan.priceFrom.toLocaleString("es-PE")}`}
                </p>

                <ul className="mt-7 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex min-w-0 gap-2.5 text-sm">
                      <span
                        className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          plan.highlighted
                            ? "bg-white/10 text-white"
                            : "bg-primary-soft text-primary"
                        }`}
                      >
                        <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      <span
                        className={`min-w-0 leading-snug ${
                          plan.highlighted ? "text-white/90" : "text-text"
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  href={`/contacto?plan=${plan.slug}`}
                  className="mt-8 w-full rounded-full"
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
