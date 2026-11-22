export type Plan = {
  slug: string;
  name: string;
  description: string;
  priceFrom: number | null;
  highlighted: boolean;
  badge?: string;
  features: string[];
};

export const plans: Plan[] = [
  {
    slug: "esencial",
    name: "Esencial",
    description:
      "Web de presentación clara para mostrar tu negocio y recibir consultas.",
    priceFrom: 500,
    highlighted: false,
    // TODO(Daniel): confirmar alcance
    features: [
      "Hasta 5 secciones",
      "Diseño a medida responsive",
      "Integración con WhatsApp",
      "SEO básico y técnico",
      "Publicación en hosting",
    ],
  },
  {
    slug: "profesional",
    name: "Profesional",
    description:
      "Web completa a medida, con formularios, analítica y panel para editar contenido.",
    // TODO(Daniel): definir precios
    priceFrom: null,
    highlighted: true,
    badge: "Más elegido",
    // TODO(Daniel): confirmar alcance
    features: [
      "Web completa a medida",
      "Panel para editar contenido",
      "Formularios de contacto",
      "Analítica web configurada",
      "SEO técnico y local",
      "Integración con WhatsApp",
    ],
  },
  {
    slug: "a-medida",
    name: "A medida",
    description:
      "Software, app o automatización con alcance y precio según tu proyecto.",
    // TODO(Daniel): definir precios
    priceFrom: null,
    highlighted: false,
    // TODO(Daniel): confirmar alcance
    features: [
      "Software, app o automatización",
      "Alcance definido en propuesta",
      "Prototipo antes de programar",
      "Desarrollo con avances compartidos",
      "Capacitación y soporte inicial",
    ],
  },
];
