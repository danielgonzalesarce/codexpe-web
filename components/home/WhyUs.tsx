import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Code2, Gauge, Handshake, LifeBuoy } from "lucide-react";

const items = [
  {
    Icon: Code2,
    title: "Código a medida, no plantillas",
    description:
      "Cada proyecto se diseña y programa según tu negocio, sin atajos genéricos.",
  },
  {
    Icon: Gauge,
    title: "Rápido en celular",
    description:
      "Sitios y sistemas pensados para cargar bien en móvil y convertir visitas en consultas.",
  },
  {
    Icon: Handshake,
    title: "Trato directo",
    description:
      "Hablas con quien desarrolla tu proyecto. Menos intermediarios, más claridad.",
  },
  {
    Icon: LifeBuoy,
    title: "Soporte después de la entrega",
    description:
      "Te acompañamos tras el lanzamiento para que tu producto siga funcionando.",
  },
] as const;

export function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-white section-y">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
          <Reveal>
            <SectionTitle
              index="03"
              eyebrow="Por qué CodexPe"
              title={
                <>
                  Trabajo serio,{" "}
                  <span className="text-accent">comunicación clara</span>
                </>
              }
            />
          </Reveal>
          <Reveal delay={0.05}>
            <p className="max-w-xl text-base leading-relaxed text-text-muted md:text-lg lg:pb-1 lg:text-right">
              Construimos páginas web, sistemas y apps con foco en utilidad y
              acompañamiento. Sin intermediarios innecesarios ni promesas
              genéricas.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:gap-6">
          {items.map((item, index) => (
            <Reveal key={item.title} delay={0.04 + index * 0.05}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-border bg-white p-6 pt-7 shadow-[0_16px_40px_rgba(15,23,42,0.05)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_28px_56px_rgba(10,102,255,0.12)] md:p-8 md:pt-9">
                <div
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-[#3b82f6]"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/[0.07] via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute -bottom-4 -right-1 font-display text-[5.5rem] font-bold leading-none tracking-tight text-primary/[0.06]"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative flex items-start justify-between gap-4">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-[#3b82f6] text-white shadow-[0_12px_28px_rgba(10,102,255,0.28)] transition-transform duration-300 group-hover:scale-105">
                    <item.Icon
                      className="h-6 w-6"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="rounded-full border border-primary/15 bg-primary-soft px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.12em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="relative mt-7 font-display text-xl font-semibold tracking-tight text-text md:text-[1.4rem]">
                  {item.title}
                </h3>
                <p className="relative mt-3 max-w-sm text-sm leading-relaxed text-text-muted md:text-[0.95rem]">
                  {item.description}
                </p>

                <div
                  className="relative mt-6 h-1 w-12 rounded-full bg-primary/25 transition-all duration-300 group-hover:w-20 group-hover:bg-primary"
                  aria-hidden="true"
                />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
