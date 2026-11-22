import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description:
    "Cómo CodexPe trata los datos personales enviados a través del formulario de contacto.",
};

export default function PrivacidadPage() {
  return (
    <section className="bg-white pb-16 pt-28 md:pb-20 md:pt-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="mb-3 font-mono text-xs font-medium text-primary md:text-sm">
            Legal
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-text">
            Política de privacidad
          </h1>
          {/* TODO(Daniel): revisar el texto con asesoría legal (Ley N° 29733 de protección de datos personales). */}
          <div className="prose-custom mt-8 space-y-6 text-sm leading-relaxed text-text-muted md:text-base">
            <p>
              En {site.name} tratamos los datos personales que nos envías a
              través del formulario de contacto o por WhatsApp para responder a
              tu solicitud de cotización y dar seguimiento a tu proyecto.
            </p>
            <h2 className="font-display text-xl font-semibold text-text">
              Datos que recogemos
            </h2>
            <p>
              Nombre, correo electrónico, número de WhatsApp, tipo de proyecto,
              presupuesto aproximado (si lo indicas) y el mensaje que nos
              escribes.
            </p>
            <h2 className="font-display text-xl font-semibold text-text">
              Para qué los usamos
            </h2>
            <p>
              Únicamente para responder a tu solicitud, preparar una propuesta y
              comunicarnos contigo sobre el posible proyecto. No vendemos tus
              datos a terceros.
            </p>
            <h2 className="font-display text-xl font-semibold text-text">
              Conservación y eliminación
            </h2>
            <p>
              Conservamos los datos el tiempo necesario para gestionar la
              solicitud. Puedes pedir su eliminación escribiéndonos por WhatsApp
              al {site.whatsappDisplay}
              {site.email ? ` o al correo ${site.email}` : ""}.
            </p>
            <h2 className="font-display text-xl font-semibold text-text">
              Analítica web
            </h2>
            <p>
              Si la analítica web está activa (Google Analytics), se pueden
              recopilar datos de uso agregados de la navegación en este sitio
              para entender cómo se utiliza y mejorarlo.
            </p>
            <h2 className="font-display text-xl font-semibold text-text">
              Contacto
            </h2>
            <p>
              Responsable: {site.founder.name} — {site.location}. WhatsApp:{" "}
              {site.whatsappDisplay}.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
