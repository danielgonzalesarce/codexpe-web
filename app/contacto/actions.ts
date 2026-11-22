"use server";

import {
  contactFormSchema,
  getFieldErrors,
  type ContactFieldErrors,
} from "@/lib/validation";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

export type ContactActionState = {
  ok: boolean;
  partial?: boolean;
  message: string;
  errors?: ContactFieldErrors;
  payload?: {
    name: string;
    email: string;
    whatsapp: string;
    projectType: string;
    budget?: string;
    message: string;
    plan?: string;
    service?: string;
  };
};

function getString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export async function submitContactForm(
  _prevState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const raw = {
    name: getString(formData, "name"),
    email: getString(formData, "email"),
    whatsapp: getString(formData, "whatsapp"),
    projectType: getString(formData, "projectType"),
    budget: getString(formData, "budget"),
    message: getString(formData, "message"),
    privacy: getString(formData, "privacy") === "on" || getString(formData, "privacy") === "true",
    website: getString(formData, "website"),
    plan: getString(formData, "plan"),
    service: getString(formData, "service"),
    source: getString(formData, "source") || "contact_form",
  };

  // Honeypot: silently succeed without storing
  if (raw.website.trim().length > 0) {
    return {
      ok: true,
      message: "¡Gracias! Te responderemos lo antes posible.",
    };
  }

  const parsed = contactFormSchema.safeParse({
    ...raw,
    privacy: raw.privacy ? true : false,
    budget: raw.budget || "",
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: "Revisa los campos marcados e inténtalo de nuevo.",
      errors: getFieldErrors(parsed.error),
    };
  }

  const data = parsed.data;
  const payload = {
    name: data.name,
    email: data.email,
    whatsapp: data.whatsapp,
    projectType: data.projectType,
    budget: data.budget || undefined,
    message: data.message,
    plan: data.plan || undefined,
    service: data.service || undefined,
  };

  let saved = false;
  let emailed = false;

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && supabaseKey) {
    try {
      const supabase = createClient(supabaseUrl, supabaseKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
      const { error } = await supabase.from("leads").insert({
        name: data.name,
        email: data.email,
        whatsapp: data.whatsapp,
        project_type: data.projectType,
        budget: data.budget || null,
        message: data.message,
        source: data.source || "contact_form",
        plan: data.plan || data.service || null,
      });
      if (!error) {
        saved = true;
      }
    } catch {
      saved = false;
    }
  }

  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.LEADS_TO_EMAIL;
  const fromEmail = process.env.LEADS_FROM_EMAIL;

  if (resendKey && toEmail && fromEmail) {
    try {
      const resend = new Resend(resendKey);
      await resend.emails.send({
        from: fromEmail,
        to: toEmail,
        subject: `Nuevo lead: ${data.projectType} — ${data.name}`,
        text: [
          `Nombre: ${data.name}`,
          `Correo: ${data.email}`,
          `WhatsApp: ${data.whatsapp}`,
          `Tipo: ${data.projectType}`,
          `Presupuesto: ${data.budget || "No indicado"}`,
          `Plan/servicio: ${data.plan || data.service || "No indicado"}`,
          "",
          data.message,
        ].join("\n"),
      });
      emailed = true;
    } catch {
      emailed = false;
    }
  }

  if (!saved && !emailed) {
    return {
      ok: true,
      partial: true,
      message:
        "Recibimos tu mensaje. Si prefieres una respuesta más rápida, también puedes enviarlo por WhatsApp.",
      payload,
    };
  }

  return {
    ok: true,
    partial: !saved,
    message: "¡Gracias! Te responderemos lo antes posible.",
    payload,
  };
}
