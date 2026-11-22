import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Code2, Gauge, Handshake, LifeBuoy } from "lucide-react";

const items = [
  {
    Icon: Code2,
    title: "A medida, no plantillas",
    description:
      "Cada proyecto se diseña y programa según tu negocio.",
  },
  {
    Icon: Gauge,
    title: "Rápido en celular",
    description:
      "Pensado para cargar bien en móvil y convertir visitas en consultas.",
  },
  {
    Icon: Handshake,
    title: "Trato directo",
    description:
      "Hablas con quien desarrolla. Menos intermediarios, más claridad.",
  },
  {
    Icon: LifeBuoy,
    title: "Soporte al entregar",
    description:
      "Te acompañamos después del lanzamiento para que siga funcionando.",
  },
] as const;

export function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-white section-y">
      <div className="relative mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-16">
          <Reveal className="lg:sticky lg:top-28">
            <SectionTitle
              index="04"
              eyebrow="Por qué CodexPe"
              title={
                <>
                  Cómo nos diferenciamos al{" "}
                  <span className="text-accent">construir</span>
                </>
              }
              description="Cuatro promesas concretas. El resto se demuestra en el proyecto."
            />
          </Reveal>

          <div className="grid min-w-0 gap-4 sm:grid-cols-2">
            {items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="h-full rounded-3xl bg-[#f4f7fb] p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-primary shadow-xs">
                    <item.Icon
                      className="h-5 w-5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-text">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
