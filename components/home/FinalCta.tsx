import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { site } from "@/data/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { ArrowRight } from "lucide-react";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-dark section-y">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(10,102,255,0.32),transparent_55%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-16 top-10 h-56 w-56 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            eyebrow="Siguiente paso"
            align="center"
            inverted
            className="mx-auto"
            title="¿Tienes una idea o un negocio que quiere crecer?"
            description="Cuéntanos qué necesitas y te respondemos con una propuesta clara de alcance, tiempos y siguiente paso."
          />
          <div className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button
              href={getWhatsAppUrl()}
              size="lg"
              className="w-full rounded-xl px-6 shadow-glow sm:w-auto"
            >
              <WhatsAppIcon size={20} />
              Cotizar por WhatsApp
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            {site.calendarUrl ? (
              <Button
                href={site.calendarUrl}
                variant="dark"
                size="lg"
                className="w-full rounded-xl px-6 sm:w-auto"
              >
                Agendar una llamada
              </Button>
            ) : (
              <Button
                href="/contacto"
                variant="dark"
                size="lg"
                className="w-full rounded-xl px-6 sm:w-auto"
              >
                Ir al formulario
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
