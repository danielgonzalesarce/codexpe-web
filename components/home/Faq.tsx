import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { faqItems } from "@/data/faq";

export function Faq() {
  return (
    <section className="relative overflow-hidden bg-white section-y" id="faq">
      <div className="relative mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-16">
          <Reveal className="lg:sticky lg:top-28">
            <SectionTitle
              eyebrow="FAQ"
              title={
                <>
                  Respuestas claras{" "}
                  <span className="text-accent">antes de cotizar</span>
                </>
              }
              description="Tiempos, pagos, hosting y soporte: lo básico antes de pedirnos una cotización."
            />
          </Reveal>
          <Reveal delay={0.06} className="min-w-0">
            <Accordion items={faqItems} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
