import { site, socialLinks } from "@/data/site";

type JsonLd = Record<string, unknown>;

export function getProfessionalServiceSchema(): JsonLd {
  const sameAs = [
    site.founder.portfolioUrl,
    site.founder.linkedinUrl,
    ...socialLinks.map((item) => item.url),
  ].filter(Boolean);

  const schema: JsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: site.siteUrl,
    description: site.description,
    areaServed: [
      { "@type": "City", name: "Lima" },
      { "@type": "Country", name: "Perú" },
    ],
    serviceType: [
      "Desarrollo de páginas web",
      "Software y sistemas a medida",
      "Apps Android, iOS y web",
      "Automatización con inteligencia artificial",
    ],
    knowsAbout: [
      "páginas web Lima",
      "desarrollo web",
      "software a medida",
      "aplicaciones móviles",
      "sistemas y APIs",
      "inteligencia artificial",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lima",
      addressRegion: "Lima",
      addressCountry: "PE",
    },
    telephone: `+${site.whatsappNumber}`,
    founder: {
      "@type": "Person",
      name: site.founder.name,
      jobTitle: site.founder.role,
      url: site.founder.portfolioUrl,
      sameAs: [site.founder.linkedinUrl, site.founder.portfolioUrl],
    },
  };

  if (site.email) {
    schema.email = site.email;
  }

  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  return schema;
}

export function getOrganizationSchema(): JsonLd {
  const schema: JsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.siteUrl,
    description: site.description,
    logo: `${site.siteUrl.replace(/\/$/, "")}/images/logo/logo-agencia.png`,
  };

  if (site.email) {
    schema.email = site.email;
  }

  const sameAs = socialLinks.map((item) => item.url);
  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  return schema;
}

export function getProjectSchema(project: {
  name: string;
  summary: string;
  slug: string;
  tech: string[];
  image?: string;
}): JsonLd {
  const base = site.siteUrl.replace(/\/$/, "");
  const schema: JsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    url: `${base}/proyectos/${project.slug}`,
    creator: {
      "@type": "Organization",
      name: site.name,
      url: site.siteUrl,
    },
  };

  if (project.image) {
    schema.image = project.image.startsWith("http")
      ? project.image
      : `${base}${project.image}`;
  }

  if (project.tech.length > 0) {
    schema.keywords = project.tech.join(", ");
  }

  return schema;
}

export function getBreadcrumbSchema(
  items: Array<{ name: string; path: string }>,
): JsonLd {
  const base = site.siteUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${base}${item.path}`,
    })),
  };
}
