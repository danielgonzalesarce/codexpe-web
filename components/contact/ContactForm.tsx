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
import { CheckCircle2 } from "lucide-react";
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

function defaultProjectType(service: string) {
  if (service === "paginas-web") return "Página web";
  if (service === "software-a-medida") return "Software a medida";
  if (service === "apps-moviles") return "App móvil";
  if (service === "automatizacion-ia") return "Automatización e IA";
  return "";
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      size="lg"
      className="w-full rounded-full px-8 sm:w-auto"
      disabled={pending}
    >
      {pending ? "Enviando..." : "Enviar solicitud"}
    </Button>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-[13px] text-danger" role="alert">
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
  const preselectedType = defaultProjectType(initialService);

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

  if (state.ok) {
    return (
      <div className="max-w-lg py-6">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight text-text">
          {state.message}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-text-muted">
          Si quieres agilizar, envíanos el mismo resumen por WhatsApp.
        </p>
        {whatsappHref ? (
          <Button
            href={whatsappHref}
            className="mt-6 rounded-full bg-whatsapp hover:bg-[#1ebe57]"
            onClick={() =>
              trackEvent("click_whatsapp", { location: "form_success" })
            }
          >
            <WhatsAppIcon size={18} />
            Continuar por WhatsApp
          </Button>
        ) : null}
      </div>
    );
  }

  return (
    <form action={formAction} className="relative" noValidate>
      <div aria-live="polite" className="sr-only">
        {state.message}
      </div>
      <input type="hidden" name="plan" value={initialPlan} />
      <input type="hidden" name="service" value={initialService} />
      <input type="hidden" name="source" value="contact_form" />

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

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="name" className="mb-2 block text-[13px] font-medium text-text">
            Nombre
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Nombre y apellido"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className="field-input"
          />
          <FieldError id="name-error" message={errors.name} />
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-[13px] font-medium text-text">
            Correo
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="tucorreo@empresa.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="field-input"
          />
          <FieldError id="email-error" message={errors.email} />
        </div>

        <div>
          <label htmlFor="whatsapp" className="mb-2 block text-[13px] font-medium text-text">
            WhatsApp
          </label>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="936 068 781"
            required
            aria-invalid={Boolean(errors.whatsapp)}
            aria-describedby={errors.whatsapp ? "whatsapp-error" : undefined}
            className="field-input"
          />
          <FieldError id="whatsapp-error" message={errors.whatsapp} />
        </div>
      </div>

      <fieldset className="mt-8">
        <legend className="mb-3 text-[13px] font-medium text-text">
          Tipo de proyecto
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {PROJECT_TYPES.map((type) => (
            <label
              key={type}
              className="flex cursor-pointer items-center gap-3 rounded-[10px] border border-[#e6e8ee] bg-white px-4 py-3 text-sm text-text transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary-soft has-[:checked]:text-primary"
            >
              <input
                type="radio"
                name="projectType"
                value={type}
                required
                defaultChecked={preselectedType === type}
                className="sr-only"
              />
              {type}
            </label>
          ))}
        </div>
        <FieldError id="projectType-error" message={errors.projectType} />
      </fieldset>

      <fieldset className="mt-8">
        <legend className="mb-3 text-[13px] font-medium text-text">
          Presupuesto <span className="font-normal text-text-muted">· opcional</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {BUDGET_RANGES.map((range) => (
            <label
              key={range}
              className="cursor-pointer rounded-full border border-[#e6e8ee] bg-white px-3.5 py-1.5 text-[13px] text-text transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-white"
            >
              <input type="radio" name="budget" value={range} className="sr-only" />
              {range}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8">
        <label htmlFor="message" className="mb-2 block text-[13px] font-medium text-text">
          Sobre el proyecto
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="field-input"
          placeholder="Qué hace tu negocio y qué necesitas construir."
        />
        <FieldError id="message-error" message={errors.message} />
      </div>

      <div className="mt-6 flex items-start gap-2.5">
        <input
          id="privacy"
          name="privacy"
          type="checkbox"
          value="on"
          required
          aria-invalid={Boolean(errors.privacy)}
          aria-describedby={errors.privacy ? "privacy-error" : undefined}
          className="field-check mt-0.5"
        />
        <label htmlFor="privacy" className="text-[13px] leading-relaxed text-text-muted">
          Acepto la{" "}
          <a
            href="/privacidad"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            política de privacidad
          </a>
        </label>
      </div>
      <FieldError id="privacy-error" message={errors.privacy} />

      {state.message && !state.ok ? (
        <p className="mt-4 text-[13px] text-danger" role="alert">
          {state.message}
        </p>
      ) : null}

      <div className="mt-8">
        <SubmitButton />
      </div>
    </form>
  );
}
