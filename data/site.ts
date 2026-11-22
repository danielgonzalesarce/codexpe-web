export type Site = {
  name: string;
  tagline: string;
  description: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  founder: {
    name: string;
    role: string;
    portfolioUrl: string;
    linkedinUrl: string;
  };
  location: string;
  siteUrl: string;
  email: string;
  instagramUrl: string;
  tiktokUrl: string;
  facebookUrl: string;
  linkedinCompanyUrl: string;
  foundedYear: string;
  calendarUrl: string;
  responseTime: string;
};

export const site: Site = {
  name: "CodexPe", // TODO(Daniel): confirmar si el nombre legal/comercial sigue siendo Codex Studio
  tagline: "Páginas web, apps y software a medida en Lima.",
  description:
    "Agencia de software en Lima, Perú. Desarrollo de páginas web, sistemas y APIs a medida, apps Android, iOS y web, y automatizaciones con IA para empresas peruanas.",
  whatsappNumber: "51936068781", // TODO(Daniel): confirmar que es el número de la agencia.
  whatsappDisplay: "936 068 781",
  founder: {
    name: "Daniel Alexander Gonzales Arce",
    role: "Fundador y desarrollador full stack",
    portfolioUrl: "https://danielgonzalesdev.com/",
    linkedinUrl:
      "https://www.linkedin.com/in/daniel-alexander-gonzales-arce-537576383",
  },
  location: "Lima, Perú",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  // TODO(Daniel): confirmar correo de contacto de la agencia
  email: "",
  // TODO(Daniel): confirmar @ definitivo de Instagram
  instagramUrl: "",
  // TODO(Daniel): confirmar @ definitivo de TikTok
  tiktokUrl: "",
  // TODO(Daniel): confirmar página de Facebook
  facebookUrl: "",
  // TODO(Daniel): confirmar LinkedIn de la empresa
  linkedinCompanyUrl: "",
  // TODO(Daniel): confirmar año de fundación
  foundedYear: "",
  // TODO(Daniel): URL de calendario para agendar llamada de 20 minutos
  calendarUrl: "",
  // TODO(Daniel): tiempo de respuesta habitual (ej. "Respondemos en menos de 24 h")
  responseTime: "",
};

export const socialLinks = [
  { label: "Instagram", url: site.instagramUrl },
  { label: "TikTok", url: site.tiktokUrl },
  { label: "Facebook", url: site.facebookUrl },
  { label: "LinkedIn", url: site.linkedinCompanyUrl },
].filter((item) => item.url.length > 0);
