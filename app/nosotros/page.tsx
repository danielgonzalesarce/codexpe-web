import { FinalCta } from "@/components/home/FinalCta";
import { TechBadgeList } from "@/components/icons/TechBadge";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { site } from "@/data/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Sobre CodexPe — Agencia de Software en Lima",
  description:
    "Conoce a CodexPe, agencia de software en Lima liderada por Daniel Gonzales. Construimos productos digitales a medida para negocios en Perú.",
  alternates: { canonical: "/nosotros" },
};

const principles = [
  {
    title: "Alcance claro antes de programar",
    description:
      "Tiempos, entregables y precio se cierran antes de la primera línea.",
  },
  {
    title: "A medida, no una plantilla",
    description:
      "El producto se diseña para tu operación: vender, organizar o automatizar.",
  },
  {
    title: "Hablas con quien lo construye",
    description:
      "Sin capas de cuenta. Decisiones rápidas y el mismo criterio de punta a punta.",
  },
  {
    title: "Soporte cuando ya está en uso",
    description:
      "Publicamos, te dejamos listo y seguimos disponibles después del lanzamiento.",
  },
] as const;

export default function NosotrosPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-white">
        <div className="relative mx-auto grid max-w-6xl min-w-0 items-center gap-8 px-4 pb-12 pt-24 sm:px-6 sm:pb-16 sm:pt-28 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16 lg:px-8 lg:pb-20 lg:pt-32">
          <Reveal className="order-2 min-w-0 lg:order-1">
            <SectionTitle
              as="h1"
              eyebrow="Nosotros"
              title={
                <>
                  Soy Daniel. CodexPe es mi agencia en{" "}
                  <span className="text-accent">Lima</span>
                </>
              }
              description="Construyo páginas web, sistemas y apps a medida. Tú hablas conmigo, no con un intermediario."
            />

            <p className="mt-5 max-w-md text-pretty text-sm leading-relaxed text-text-muted sm:text-base">
              {site.founder.role}. Entiendo el negocio, propongo un alcance
              usable y lo programo para que funcione desde el día uno.
            </p>

            <TechBadgeList
              items={["Next.js", "TypeScript", "Supabase", "Vercel"]}
              className="mt-6"
            />

            <div className="mt-8 flex w-full min-w-0 flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <Button
                href={getWhatsAppUrl()}
                className="w-full rounded-full sm:w-auto"
              >
                <WhatsAppIcon size={18} />
                Hablar por WhatsApp
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Button>
              <Button
                href={site.founder.linkedinUrl}
                variant="secondary"
                className="w-full rounded-full sm:w-auto"
              >
                LinkedIn
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Button>
              <Button
                href={site.founder.portfolioUrl}
                variant="secondary"
                className="w-full rounded-full sm:w-auto"
              >
                Portafolio
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="order-1 min-w-0 lg:order-2">
            <figure className="relative overflow-hidden rounded-[24px] bg-[#05070c] sm:rounded-[32px]">
              <Image
                src="/images/equipo/daniel-gonzales-fundador.png"
                alt={`${site.founder.name}, ${site.founder.role}`}
                width={1254}
                height={1254}
                className="mx-auto h-auto w-full max-w-[420px] object-contain lg:max-w-none"
                sizes="(max-width: 1023px) 90vw, 560px"
                priority
              />
              <figcaption className="border-t border-white/10 px-5 py-4 sm:px-6">
                <p className="font-display text-base font-semibold tracking-tight text-white sm:text-lg">
                  {site.founder.name}
                </p>
                <p className="mt-0.5 text-sm text-white/55">
                  {site.founder.role} · {site.location}
                </p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-border bg-white section-y">
        <div className="relative mx-auto grid max-w-6xl min-w-0 items-start gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 lg:px-8">
          <Reveal className="min-w-0">
            <SectionTitle
              eyebrow="Cómo trabajo"
              title={
                <>
                  Cuatro reglas en cada{" "}
                  <span className="text-accent">proyecto</span>
                </>
              }
              description="Así evito sorpresas: mismo criterio desde el primer mensaje hasta el soporte."
            />
          </Reveal>

          <Reveal delay={0.05} className="min-w-0">
            <ol className="divide-y divide-border border-y border-border">
              {principles.map((item, index) => (
                <li
                  key={item.title}
                  className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 py-5 sm:gap-6 sm:py-6"
                >
                  <span className="font-mono text-[11px] tracking-[0.14em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-display text-lg font-semibold tracking-tight text-text sm:text-xl">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-muted sm:text-[0.95rem]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
