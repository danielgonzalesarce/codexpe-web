import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { faqItems } from "@/data/faq";

export function Faq() {
  return (
    <section className="relative overflow-hidden bg-white section-y" id="faq">
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            eyebrow="FAQ"
            align="center"
            className="mx-auto"
            title={
              <>
                Respuestas claras{" "}
                <span className="text-accent">antes de cotizar</span>
              </>
            }
            description="Tiempos, pagos, hosting y soporte: lo básico antes de pedirnos una cotización."
          />
        </Reveal>
        <Reveal className="mt-10 md:mt-12">
          <Accordion items={faqItems} />
        </Reveal>
      </div>
    </section>
  );
}
