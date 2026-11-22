import { z } from "zod";

export const PROJECT_TYPES = [
  "Página web",
  "Software a medida",
  "App móvil",
  "Automatización e IA",
  "Otro",
] as const;

export const BUDGET_RANGES = [
  "S/ 500 – S/ 1,000",
  "S/ 1,000 – S/ 3,000",
  "S/ 3,000 – S/ 8,000",
  "Más de S/ 8,000",
  "Aún no lo sé",
] as const;

function normalizeWhatsApp(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("51") && digits.length === 11) {
    return digits.slice(2);
  }
  return digits;
}

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Ingresa tu nombre (mínimo 2 caracteres).")
    .max(100, "El nombre es demasiado largo."),
  email: z
    .email("Ingresa un correo válido.")
    .max(160, "El correo es demasiado largo."),
  whatsapp: z
    .string()
    .trim()
    .max(20, "El número de WhatsApp es demasiado largo.")
    .transform(normalizeWhatsApp)
    .refine((value) => /^\d{9}$/.test(value), {
      message: "Ingresa un WhatsApp peruano de 9 dígitos (puedes usar +51).",
    }),
  projectType: z.enum(PROJECT_TYPES, {
    error: "Selecciona un tipo de proyecto.",
  }),
  budget: z.union([z.enum(BUDGET_RANGES), z.literal("")]).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Cuéntanos un poco más (mínimo 10 caracteres).")
    .max(2000, "El mensaje es demasiado largo."),
  privacy: z.literal(true, {
    error: "Debes aceptar la política de privacidad.",
  }),
  website: z.string().max(0, "Spam detectado.").optional().or(z.literal("")),
  plan: z.string().max(60).optional(),
  service: z.string().max(80).optional(),
  source: z.string().max(80).optional(),
});

export type ContactFormInput = z.input<typeof contactFormSchema>;
export type ContactFormData = z.output<typeof contactFormSchema>;

export type ContactFieldErrors = Partial<
  Record<keyof ContactFormInput | "form", string>
>;

export function getFieldErrors(
  error: z.ZodError,
): ContactFieldErrors {
  const fieldErrors: ContactFieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form") as keyof ContactFieldErrors;
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}
