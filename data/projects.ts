export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  challenge: string;
  solution: string;
  result: string;
  tech: string[];
  image: string;
  liveUrl: string;
  featured: boolean;
};

/**
 * Proyectos publicados (URLs en vivo).
 * Categorías alineadas con servicios CodexPe:
 * - Páginas web
 * - E-commerce
 * - Software a medida
 */
export const projects: Project[] = [
  {
    slug: "lumina-hotel-spa",
    name: "Lumina Hotel & Spa",
    category: "Software a medida",
    summary:
      "Plataforma propia para mostrar habitaciones, reservas y experiencia hotelera en un solo producto digital.",
    challenge:
      "Se necesitaba un producto demo completo de hospitalidad: habitaciones, tarifas, galería y flujo de reserva juntos.",
    solution:
      "Construimos una plataforma web publicada con catálogo de habitaciones, galería, testimonios y estructura lista para operación hotelera.",
    result: "",
    tech: ["React", "Firebase", "Vercel"],
    image: "",
    liveUrl: "https://lumina-hotel-spa.vercel.app/",
    featured: true,
  },
  {
    slug: "luxe-tech",
    name: "Luxe Tech",
    category: "E-commerce",
    summary:
      "Tienda online de tecnología con catálogo, carrito y experiencia de compra moderna.",
    challenge:
      "El negocio necesitaba vender tecnología en línea con una experiencia de compra clara.",
    solution:
      "Desarrollamos un e-commerce con colecciones, navegación fluida y flujo de compra orientado a conversión.",
    result: "",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "",
    liveUrl: "https://luxe-tech-e-commerce-premium-lima.vercel.app/",
    featured: true,
  },
  {
    slug: "mj-elevadores",
    name: "MJ Elevadores",
    category: "Páginas web",
    summary:
      "Sitio corporativo de mantenimiento, modernización e instalación de ascensores.",
    challenge:
      "La empresa necesitaba una presencia web moderna para servicios, productos, políticas y contacto institucional.",
    solution:
      "Reconstruimos el sitio en Next.js con secciones de servicios, productos, equipo, clientes y canales de contacto claros.",
    result: "",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "",
    liveUrl: "https://mjelevadores.vercel.app/",
    featured: true,
  },
  {
    slug: "ritual-coffee",
    name: "Ritual Coffee",
    category: "Páginas web",
    summary:
      "Web con carta y pedidos por WhatsApp para una cafetería de Santa Anita.",
    challenge:
      "Ritual Coffee no tenía una carta pública clara de café, crepes y waffles ni un canal directo de pedido.",
    solution:
      "Diseñamos un sitio con carta, ubicación, FAQ y pedidos por WhatsApp desde Santa Anita.",
    result: "",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "",
    liveUrl: "https://ritual-coffee.vercel.app/",
    featured: true,
  },
  {
    slug: "aceros-marin",
    name: "Aceros Marín",
    category: "Páginas web",
    summary:
      "Web de taller en Ate: corte, doblez, rolado, bombeado y pestañado, con cotización por WhatsApp.",
    challenge:
      "Aceros Marín E.I.R.L. necesitaba mostrar capacidad de taller (guillotina y plegadora de 6 m, rolado y tapas) y un canal claro de cotización.",
    solution:
      "Publicamos el sitio en dominio propio con servicios, galería, ubicación en el Parque Industrial El Asesor y pedidos por WhatsApp.",
    result: "",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "",
    liveUrl: "https://www.acerosmarin-atte.com/",
    featured: true,
  },
  {
    slug: "studio-paucolor",
    name: "Studio Paucolor",
    category: "Páginas web",
    summary:
      "Sitio de estética y uñas con servicios destacados y reserva por WhatsApp.",
    challenge:
      "El estudio no tenía una página para mostrar uñas, maquillaje y peinado ni para reservar citas.",
    solution:
      "Publicamos servicios, horarios y un flujo de reserva directa por WhatsApp.",
    result: "",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "",
    liveUrl: "https://paucolor-web.vercel.app/",
    featured: false,
  },
  {
    slug: "artesanos-makis-alitas",
    name: "Artesanos! Alitas y Makis",
    category: "Páginas web",
    summary:
      "Landing de restaurante con combos, sabores, delivery y pedidos por WhatsApp.",
    challenge:
      "El local necesitaba mostrar combos de alitas y makis, sabores y canales de pedido en Santa Anita.",
    solution:
      "Montamos una web con carta de combos, reseñas, ubicación, horarios e integración WhatsApp / Rappi.",
    result: "",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "",
    liveUrl: "https://artesanos-makis-alitas.vercel.app/",
    featured: false,
  },
  {
    slug: "pan-y-fuego",
    name: "Pan y Fuego",
    category: "Páginas web",
    summary:
      "Web de sánguches a la parrilla con carta, sedes y pedido por WhatsApp.",
    challenge:
      "El negocio requería una carta digital clara para dos sedes (Santa Anita y La Victoria) y recojo coordinado.",
    solution:
      "Construimos un sitio con carta, sedes, horarios y envío del pedido por WhatsApp de cada local.",
    result: "",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "",
    liveUrl: "https://pan-fuego.vercel.app/",
    featured: false,
  },
  {
    slug: "roots-protein",
    name: "Roots Protein Bar",
    category: "Páginas web",
    summary:
      "Sitio de waffles y frappés altos en proteína con pedido por WhatsApp.",
    challenge:
      "Roots necesitaba comunicar su propuesta fitness (proteína, sin gluten/lactosa/azúcar) y facilitar pedidos.",
    solution:
      "Diseñamos una web con carta por categorías, historia del local, ubicación y WhatsApp para delivery.",
    result: "",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "",
    liveUrl: "https://rootsprotein.vercel.app/",
    featured: false,
  },
  {
    slug: "jb-empresa",
    name: "Portafolio JB Empresa",
    category: "Páginas web",
    summary:
      "Portada web de consultora con servicios y portafolio de productos digitales.",
    challenge:
      "JB Empresa no tenía una portada clara de lo que ofrece ni un camino directo de contacto.",
    solution:
      "Ordenamos servicios y casos en una web de presentación con filtros y contacto explícito.",
    result: "",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "",
    liveUrl: "https://portafoliojb-empresa-g1qz.vercel.app/",
    featured: false,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectCategories(): string[] {
  return Array.from(new Set(projects.map((project) => project.category)));
}

export function getRelatedProjects(
  category: string,
  excludeSlug: string,
  limit = 3,
): Project[] {
  const sameCategory = projects.filter(
    (project) =>
      project.category === category && project.slug !== excludeSlug,
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const extras = projects.filter(
    (project) =>
      project.slug !== excludeSlug &&
      !sameCategory.some((item) => item.slug === project.slug),
  );
  return [...sameCategory, ...extras].slice(0, limit);
}

export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { prev: null, next: null };
  const prev = projects[(index - 1 + projects.length) % projects.length] ?? null;
  const next = projects[(index + 1) % projects.length] ?? null;
  return {
    prev: prev?.slug === slug ? null : prev,
    next: next?.slug === slug ? null : next,
  };
}
