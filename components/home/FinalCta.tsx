import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { ArrowRight } from "lucide-react";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-white pb-16 pt-6 md:pb-20 md:pt-8">
      <div className="relative mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative grid w-full min-w-0 overflow-hidden rounded-[24px] bg-gradient-brand px-5 py-10 text-white sm:rounded-[32px] sm:px-10 md:px-12 md:py-14 lg:grid-cols-[minmax(0,1.15fr)_auto] lg:items-center lg:gap-12 lg:px-14">
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.45) 1px, transparent 0)",
                backgroundSize: "22px 22px",
                maskImage:
                  "linear-gradient(120deg, rgba(0,0,0,0.7), transparent 70%)",
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/15 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative min-w-0">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/75">
                Siguiente paso
              </p>
              <h2 className="mt-3 max-w-xl text-pretty font-display text-[clamp(1.55rem,7vw,2.7rem)] font-bold tracking-[-0.03em] text-white">
                ¿Listo para construir tu proyecto?
              </h2>
              <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-white/80">
                Cuéntanos qué necesitas. Te respondemos con alcance, tiempos y
                el siguiente paso — sin rodeos.
              </p>
            </div>

            <div className="relative mt-8 flex w-full min-w-0 flex-col gap-3 sm:flex-row lg:mt-0 lg:w-auto lg:min-w-[16.5rem] lg:flex-col">
              <Button
                href={getWhatsAppUrl()}
                size="lg"
                variant="dark"
                className="w-full rounded-full px-6 shadow-[0_12px_28px_rgba(10,18,32,0.18)]"
              >
                <WhatsAppIcon size={20} />
                Cotizar por WhatsApp
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href={site.calendarUrl || "/contacto"}
                variant="ghost"
                size="lg"
                className="w-full rounded-full border border-white/40 bg-transparent px-6 text-white hover:bg-white/10 hover:text-white"
              >
                {site.calendarUrl ? "Agendar una llamada" : "Ir al formulario"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
