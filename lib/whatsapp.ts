import { site } from "@/data/site";

const DEFAULT_MESSAGE =
  "Hola CodexPe 👋 Quisiera cotizar un proyecto.";

export function getWhatsAppUrl(message: string = DEFAULT_MESSAGE): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getFloatingWhatsAppUrl(): string {
  return getWhatsAppUrl(DEFAULT_MESSAGE);
}

export type LeadWhatsAppPayload = {
  name: string;
  email: string;
  whatsapp: string;
  projectType: string;
  budget?: string;
  message: string;
  plan?: string;
  service?: string;
};

export function formatLeadWhatsAppMessage(data: LeadWhatsAppPayload): string {
  const lines = [
    "Hola CodexPe 👋 Quisiera cotizar un proyecto.",
    "",
    `Nombre: ${data.name}`,
    `Correo: ${data.email}`,
    `WhatsApp: ${data.whatsapp}`,
    `Tipo de proyecto: ${data.projectType}`,
  ];

  if (data.budget) {
    lines.push(`Presupuesto: ${data.budget}`);
  }
  if (data.plan) {
    lines.push(`Plan de interés: ${data.plan}`);
  }
  if (data.service) {
    lines.push(`Servicio: ${data.service}`);
  }

  lines.push("", `Mensaje: ${data.message}`);
  return lines.join("\n");
}

export function getLeadWhatsAppUrl(data: LeadWhatsAppPayload): string {
  return getWhatsAppUrl(formatLeadWhatsAppMessage(data));
}
