import { ContactForm } from "@/components/contact/ContactForm";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { site, socialLinks } from "@/data/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { CheckCircle2, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Cotiza tu Proyecto",
  description:
    "Cuéntanos tu idea y te enviamos una propuesta. Escríbenos por WhatsApp o completa el formulario.",
  alternates: { canonical: "/contacto" },
  robots: { index: true, follow: true },
};

type ContactPageProps = {
  searchParams: Promise<{ plan?: string; servicio?: string }>;
};

async function ContactContent({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string; servicio?: string }>;
}) {
  const params = await searchParams;
  const plan = typeof params.plan === "string" ? params.plan : "";
  const servicio = typeof params.servicio === "string" ? params.servicio : "";

  return <ContactForm initialPlan={plan} initialService={servicio} />;
}

const nextSteps = [
  "Revisamos tu mensaje y el alcance",
  "Te respondemos con dudas o propuesta",
  "Definimos tiempos y siguiente paso",
] as const;

export default function ContactoPage({ searchParams }: ContactPageProps) {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-white">
        <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 lg:px-8 lg:pb-14 lg:pt-32">
          <Reveal>
            <SectionTitle
              as="h1"
              eyebrow="Contacto"
              title={
                <>
                  Cuéntanos sobre tu{" "}
                  <span className="text-accent">proyecto</span>
                </>
              }
              description="Completa el formulario o escríbenos por WhatsApp. Te respondemos con los siguientes pasos y una propuesta clara."
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-white section-y">
        <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-[1.35fr_0.65fr] lg:gap-10 lg:px-8">
          <Reveal>
            <div className="rounded-[24px] border border-border/90 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.04)] md:p-8">
              <div className="mb-6 border-b border-border pb-5">
                <h2 className="font-display text-xl font-semibold tracking-tight text-text">
                  Solicitud de cotización
                </h2>
                <p className="mt-1.5 text-sm text-text-muted">
                  Los campos marcados son necesarios para prepararte una
                  respuesta útil.
                </p>
              </div>
              <Suspense
                fallback={
                  <p className="text-sm text-text-muted">Cargando formulario…</p>
                }
              >
                <ContactContent searchParams={searchParams} />
              </Suspense>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <aside className="space-y-5 lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-[24px] border border-border/90 bg-white shadow-[0_16px_40px_rgba(15,23,42,0.04)]">
                <div className="border-b border-border bg-[linear-gradient(160deg,#f0fdf4_0%,#ffffff_100%)] px-6 py-5">
                  <p className="font-display text-sm font-semibold tracking-tight text-text">
                    Habla directo por WhatsApp
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-text-muted">
                    Ideal si quieres una respuesta rápida sobre alcance o
                    tiempos.
                  </p>
                  <Button
                    href={getWhatsAppUrl()}
                    className="mt-4 w-full rounded-xl bg-whatsapp hover:bg-[#1ebe57]"
                  >
                    <WhatsAppIcon size={18} />
                    Escribir al {site.whatsappDisplay}
                  </Button>
                </div>
                <div className="space-y-4 px-6 py-5">
                  <div className="flex gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-text">Ubicación</p>
                      <p className="text-sm text-text-muted">{site.location}</p>
                    </div>
                  </div>
                  {site.email ? (
                    <div>
                      <p className="text-sm font-medium text-text">Correo</p>
                      <a
                        href={`mailto:${site.email}`}
                        className="text-sm text-primary"
                      >
                        {site.email}
                      </a>
                    </div>
                  ) : null}
                  {site.responseTime ? (
                    <div>
                      <p className="text-sm font-medium text-text">
                        Tiempo de respuesta
                      </p>
                      <p className="text-sm text-text-muted">
                        {site.responseTime}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-sm font-medium text-text">
                        Tiempo de respuesta
                      </p>
                      <p className="text-sm text-text-muted">
                        Te respondemos en cuanto revisemos tu solicitud.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="rounded-[24px] border border-border/90 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.04)]">
                <h2 className="font-display text-base font-semibold tracking-tight text-text">
                  Qué pasa después
                </h2>
                <ol className="mt-4 space-y-3">
                  {nextSteps.map((step, index) => (
                    <li key={step} className="flex gap-3 text-sm text-text-muted">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>
                        <span className="font-medium text-text">
                          {index + 1}.{" "}
                        </span>
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {socialLinks.length > 0 ? (
                <div className="rounded-[24px] border border-border/90 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.04)]">
                  <h2 className="font-display text-base font-semibold tracking-tight text-text">
                    Redes
                  </h2>
                  <ul className="mt-4 space-y-2">
                    {socialLinks.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-primary transition-colors hover:text-primary-hover"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  );
}
