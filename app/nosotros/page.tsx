import { TechBadgeList } from "@/components/icons/TechBadge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { site } from "@/data/site";
import {
  ArrowRight,
  ExternalLink,
  FileCheck2,
  HeartHandshake,
  Layers,
  MessagesSquare,
  Monitor,
  Server,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Sobre CodexPe — Agencia de Software en Lima",
  description:
    "Conoce a CodexPe, agencia de software en Lima liderada por Daniel Gonzales. Construimos productos digitales a medida para negocios en Perú.",
  alternates: { canonical: "/nosotros" },
};

const stackSignals = [
  { icon: Monitor, label: "Páginas web" },
  { icon: Server, label: "Software a medida" },
  { icon: Layers, label: "Apps y automatización" },
] as const;

const principles = [
  {
    icon: FileCheck2,
    title: "Claridad antes de programar",
    description:
      "Definimos alcance, tiempos y entregables antes de escribir la primera línea.",
  },
  {
    icon: Wrench,
    title: "Código útil, no decorativo",
    description:
      "Priorizamos lo que ayuda a vender, organizar o ahorrar tiempo en tu negocio.",
  },
  {
    icon: MessagesSquare,
    title: "Comunicación directa",
    description:
      "Hablas con quien construye el proyecto. Menos fricción, mejores decisiones.",
  },
  {
    icon: HeartHandshake,
    title: "Acompañamiento real",
    description:
      "Publicamos, capacitamos y seguimos disponibles cuando el producto ya está en uso.",
  },
] as const;

export default function NosotrosPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-white">
        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 lg:px-8 lg:pb-20 lg:pt-32">
          <Reveal>
            <SectionTitle
              as="h1"
              eyebrow="Nosotros"
              title={
                <>
                  Sobre <span className="text-accent">CodexPe</span>
                </>
              }
              description="Somos una agencia de software de Lima liderada por Daniel Gonzales, desarrollador full stack. Construimos páginas web, sistemas, apps y automatizaciones a medida para negocios que quieren crecer con tecnología clara y útil."
            />
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {stackSignals.map((item) => (
                <li
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary-soft/80 px-3.5 py-1.5 text-xs font-medium text-primary md:text-[13px]"
                >
                  <item.icon
                    className="h-3.5 w-3.5 text-primary"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  {item.label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white section-y">
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[28px] border border-border/90 bg-white shadow-[0_24px_64px_rgba(15,23,42,0.06)] md:rounded-[32px]">
            <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
              <Reveal className="relative overflow-hidden bg-[linear-gradient(160deg,#eef2f7_0%,#f8fafc_50%,#ffffff_100%)] p-6 sm:p-8 lg:p-10">
                <div
                  className="pointer-events-none absolute inset-0 opacity-60"
                  style={{
                    background:
                      "radial-gradient(ellipse 70% 55% at 40% 35%, rgba(10,102,255,0.1), transparent 65%)",
                  }}
                  aria-hidden="true"
                />
                <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[22px] shadow-[0_20px_48px_rgba(15,23,42,0.08)]">
                  <Image
                    src="/images/equipo/daniel-gonzales-fundador.png"
                    alt={`${site.founder.name}, ${site.founder.role}`}
                    width={1254}
                    height={1254}
                    className="h-full w-full object-cover object-center"
                    sizes="(max-width: 768px) 90vw, 420px"
                    priority
                  />
                </div>
              </Reveal>

              <Reveal
                delay={0.05}
                className="flex flex-col justify-center border-t border-border/70 p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10 xl:p-12"
              >
                <p className="font-mono text-xs font-medium tracking-[0.14em] text-primary md:text-sm">
                  Fundador
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.65rem,3vw,2.35rem)] font-bold tracking-tight text-text">
                  {site.founder.name}
                </h2>
                <p className="mt-2 text-base text-text-muted">
                  {site.founder.role}
                </p>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-text-muted md:text-base">
                  Trabajo con Next.js, TypeScript y Supabase. Mi enfoque es
                  directo: entender el negocio, proponer un alcance claro y
                  construir algo que se pueda usar desde el día uno.
                </p>

                <TechBadgeList
                  items={["Next.js", "TypeScript", "Supabase", "Vercel"]}
                  className="mt-6"
                  itemClassName="bg-[#f8fafc]"
                />

                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    href={site.founder.linkedinUrl}
                    variant="secondary"
                    className="rounded-full bg-white"
                  >
                    LinkedIn
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button
                    href={site.founder.portfolioUrl}
                    variant="secondary"
                    className="rounded-full bg-white"
                  >
                    Portafolio
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white section-y">
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:gap-12">
            <Reveal>
              <SectionTitle
                eyebrow="Cómo trabajamos"
                title={
                  <>
                    Principios de{" "}
                    <span className="text-accent">trabajo</span>
                  </>
                }
              />
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-lg text-base leading-relaxed text-text-muted md:text-lg lg:justify-self-end lg:text-right">
                Criterios simples que guían cada proyecto: claridad, utilidad,
                trato directo y soporte real después del lanzamiento.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:gap-5">
            {principles.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-border/90 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.04)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_24px_56px_rgba(15,23,42,0.08)] md:p-8">
                  <div className="relative flex items-start justify-between gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                      <item.icon
                        className="h-5 w-5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="relative mt-6 font-display text-xl font-semibold tracking-tight text-text">
                    {item.title}
                  </h3>
                  <p className="relative mt-3 text-sm leading-relaxed text-text-muted md:text-[0.95rem]">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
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
              ¿Hablamos de tu proyecto?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-dark-muted md:text-lg">
              Cuéntanos qué necesitas y te respondemos con una propuesta concreta
              de alcance, tiempos y siguiente paso.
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
