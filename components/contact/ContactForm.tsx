"use client";

import { submitContactForm, type ContactActionState } from "@/app/contacto/actions";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";
import {
  BUDGET_RANGES,
  PROJECT_TYPES,
  type ContactFieldErrors,
} from "@/lib/validation";
import { getLeadWhatsAppUrl } from "@/lib/whatsapp";
import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";

type ContactFormProps = {
  initialPlan?: string;
  initialService?: string;
};

const initialState: ContactActionState = {
  ok: false,
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      className="w-full rounded-xl sm:w-auto sm:min-w-[180px]"
      disabled={pending}
    >
      {pending ? "Enviando..." : "Enviar solicitud"}
    </Button>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-danger" role="alert">
      {message}
    </p>
  );
}

export function ContactForm({
  initialPlan = "",
  initialService = "",
}: ContactFormProps) {
  const [state, formAction] = useActionState(submitContactForm, initialState);
  const trackedRef = useRef(false);
  const errors: ContactFieldErrors = state.errors ?? {};

  useEffect(() => {
    if (state.ok && !trackedRef.current) {
      trackEvent("submit_lead", {
        project_type: state.payload?.projectType ?? "",
        partial: Boolean(state.partial),
      });
      trackedRef.current = true;
    }
    if (!state.ok) {
      trackedRef.current = false;
    }
  }, [state]);

  const whatsappHref = state.payload
    ? getLeadWhatsAppUrl(state.payload)
    : undefined;

  return (
    <div>
      <div aria-live="polite" className="sr-only">
        {state.message}
      </div>

      {state.ok ? (
        <div className="rounded-[var(--radius)] border border-border bg-primary-soft/50 p-6">
          <h2 className="font-display text-xl font-semibold text-text">
            {state.message}
          </h2>
          <p className="mt-2 text-sm text-text-muted">
            Mientras tanto, puedes enviarnos el mismo resumen por WhatsApp para
            agilizar la conversación.
          </p>
          {whatsappHref ? (
            <div className="mt-5">
              <Button
                href={whatsappHref}
                variant="secondary"
                onClick={() =>
                  trackEvent("click_whatsapp", { location: "form_success" })
                }
              >
                <WhatsAppIcon size={18} />
                Enviar también por WhatsApp
              </Button>
            </div>
          ) : null}
        </div>
      ) : (
        <form action={formAction} className="space-y-5" noValidate>
          <input type="hidden" name="plan" value={initialPlan} />
          <input type="hidden" name="service" value={initialService} />
          <input type="hidden" name="source" value="contact_form" />

          {/* Honeypot */}
          <div className="absolute -left-[9999px] opacity-0" aria-hidden="true">
            <label htmlFor="website">Sitio web</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-text">
              Nombre
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className="min-h-11 w-full rounded-xl border border-border bg-white px-3.5 text-text outline-none transition-colors focus:border-primary"
            />
            <FieldError id="name-error" message={errors.name} />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-text">
                Correo
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className="min-h-11 w-full rounded-xl border border-border bg-white px-3.5 text-text outline-none transition-colors focus:border-primary"
              />
              <FieldError id="email-error" message={errors.email} />
            </div>
            <div>
              <label htmlFor="whatsapp" className="mb-1.5 block text-sm font-medium text-text">
                WhatsApp
              </label>
              <input
                id="whatsapp"
                name="whatsapp"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="936068781 o +51936068781"
                required
                aria-invalid={Boolean(errors.whatsapp)}
                aria-describedby={errors.whatsapp ? "whatsapp-error" : undefined}
                className="min-h-11 w-full rounded-xl border border-border bg-white px-3.5 text-text outline-none transition-colors focus:border-primary"
              />
              <FieldError id="whatsapp-error" message={errors.whatsapp} />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="projectType"
                className="mb-1.5 block text-sm font-medium text-text"
              >
                Tipo de proyecto
              </label>
              <select
                id="projectType"
                name="projectType"
                required
                defaultValue={
                  initialService === "paginas-web"
                    ? "Página web"
                    : initialService === "software-a-medida"
                      ? "Software a medida"
                      : initialService === "apps-moviles"
                        ? "App móvil"
                        : initialService === "automatizacion-ia"
                          ? "Automatización e IA"
                          : ""
                }
                aria-invalid={Boolean(errors.projectType)}
                aria-describedby={
                  errors.projectType ? "projectType-error" : undefined
                }
                className="min-h-11 w-full rounded-xl border border-border bg-white px-3.5 text-text outline-none transition-colors focus:border-primary"
              >
                <option value="" disabled>
                  Selecciona una opción
                </option>
                {PROJECT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              <FieldError id="projectType-error" message={errors.projectType} />
            </div>
            <div>
              <label htmlFor="budget" className="mb-1.5 block text-sm font-medium text-text">
                Presupuesto aproximado
              </label>
              <select
                id="budget"
                name="budget"
                defaultValue=""
                className="min-h-11 w-full rounded-xl border border-border bg-white px-3.5 text-text outline-none transition-colors focus:border-primary"
              >
                <option value="">Opcional</option>
                {BUDGET_RANGES.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-text">
              Mensaje
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              className="w-full rounded-xl border border-border bg-white px-3.5 py-3 text-text outline-none transition-colors focus:border-primary"
              placeholder="Cuéntanos qué hace tu negocio y qué quieres lograr."
            />
            <FieldError id="message-error" message={errors.message} />
          </div>

          <div className="flex items-start gap-3">
            <input
              id="privacy"
              name="privacy"
              type="checkbox"
              value="on"
              required
              aria-invalid={Boolean(errors.privacy)}
              aria-describedby={errors.privacy ? "privacy-error" : undefined}
              className="mt-1 h-4 w-4 rounded border-border text-primary"
            />
            <label htmlFor="privacy" className="text-sm text-text-muted">
              Acepto la{" "}
              <a href="/privacidad" className="font-medium text-primary underline-offset-2 hover:underline">
                política de privacidad
              </a>
              .
            </label>
          </div>
          <FieldError id="privacy-error" message={errors.privacy} />

          {state.message && !state.ok ? (
            <p className="text-sm text-danger" role="alert">
              {state.message}
            </p>
          ) : null}

          <SubmitButton />
        </form>
      )}
    </div>
  );
}
