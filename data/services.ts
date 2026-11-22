export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: "globe" | "layers" | "smartphone" | "bot";
  bullets: string[];
  deliverables: string[];
  tech: string[];
  seoTitle: string;
  seoDescription: string;
  detailH1: string;
  categoryMatch: string[];
};

export const services: Service[] = [
  {
    slug: "paginas-web",
    title: "Páginas web corporativas",
    short:
      "Sitios a medida, rápidos y optimizados para que te encuentren y te contacten.",
    description:
      "Diseñamos y desarrollamos sitios web pensados para negocios en Perú: claros, rápidos en celular y listos para generar consultas. Integramos WhatsApp, mapas y SEO técnico desde el primer día. Cada página se construye a medida, sin plantillas genéricas.",
    icon: "globe",
    bullets: [
      "Diseño a medida, sin plantillas",
      "SEO técnico y local desde el inicio",
      "Integración con WhatsApp y Google Maps",
    ],
    // TODO(Daniel): revisar entregables
    deliverables: [
      "Diseño aprobado antes de programar",
      "Sitio publicado y optimizado para móvil",
      "Código entregado y documentado",
      "Capacitación básica de uso",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    seoTitle: "Creación de páginas web en Lima",
    seoDescription:
      "Creación de páginas web corporativas en Lima: diseño a medida, SEO local e integración con WhatsApp para que tu negocio reciba más consultas.",
    detailH1: "Creación de páginas web en Lima",
    categoryMatch: ["Páginas web"],
  },
  {
    slug: "software-a-medida",
    title: "Software y sistemas a medida",
    short:
      "Paneles, reservas, inventarios y plataformas que se adaptan a cómo trabaja tu negocio.",
    description:
      "Construimos sistemas que reflejan tu operación real: reservas, pedidos, inventarios o paneles internos. Priorizamos claridad, roles de usuario y datos útiles para decidir. El alcance y el precio se definen antes de empezar.",
    icon: "layers",
    bullets: [
      "Paneles de administración y reportes",
      "Sistemas de reservas, pedidos o inventario",
      "Plataformas con usuarios y roles",
    ],
    // TODO(Daniel): revisar entregables
    deliverables: [
      "Alcance y prototipo aprobados",
      "Sistema en producción con roles configurados",
      "Código entregado y documentado",
      "Capacitación básica de uso",
    ],
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    seoTitle: "Desarrollo de software a medida en Perú",
    seoDescription:
      "Desarrollo de software a medida en Perú: paneles, reservas, inventarios y plataformas adaptadas a tu negocio.",
    detailH1: "Desarrollo de software a medida",
    categoryMatch: ["Software a medida"],
  },
  {
    slug: "apps-moviles",
    title: "Apps móviles",
    short:
      "Aplicaciones Android con interfaces modernas y fáciles de usar.",
    description:
      "Desarrollamos apps Android nativas con Kotlin, con interfaces claras y flujo pensado para el usuario final. Podemos conectarlas a tus sistemas, bases de datos o paneles web. Ideal cuando tu producto necesita vivir en el celular de tus clientes o tu equipo.",
    icon: "smartphone",
    bullets: [
      "Desarrollo nativo Android con Kotlin",
      "Diseño de interfaz centrado en el usuario",
      "Conexión con tus sistemas y bases de datos",
    ],
    // TODO(Daniel): revisar entregables
    deliverables: [
      "Diseño de pantallas aprobado",
      "App Android lista para publicar",
      "Código entregado y documentado",
      "Capacitación básica de uso",
    ],
    tech: ["Kotlin", "Android", "Supabase"],
    seoTitle: "Desarrollo de apps móviles Android",
    seoDescription:
      "Desarrollo de apps móviles Android con Kotlin: interfaces modernas conectadas a tus sistemas y bases de datos.",
    detailH1: "Desarrollo de apps móviles Android",
    categoryMatch: [],
  },
  {
    slug: "automatizacion-ia",
    title: "Automatización e IA",
    short:
      "Chatbots, flujos automáticos e integraciones que te ahorran horas de trabajo.",
    description:
      "Automatizamos tareas repetitivas y atención inicial con asistentes, flujos e integraciones de IA. El objetivo es ahorrar tiempo operativo y mantener respuestas consistentes. Diseñamos cada automatización según tu proceso real, no con promesas genéricas.",
    icon: "bot",
    bullets: [
      "Asistentes y chatbots para atención al cliente",
      "Automatización de reportes y tareas repetitivas",
      "Integración de modelos de IA en tus procesos",
    ],
    // TODO(Daniel): revisar entregables
    deliverables: [
      "Flujos definidos y documentados",
      "Automatización desplegada y probada",
      "Integraciones configuradas",
      "Capacitación básica de uso",
    ],
    tech: ["TypeScript", "APIs de IA", "Supabase"],
    seoTitle: "Automatización con IA para empresas",
    seoDescription:
      "Automatización con IA para empresas: chatbots, flujos automáticos e integraciones que ahorran tiempo operativo.",
    detailH1: "Automatización con IA para empresas",
    categoryMatch: [],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
