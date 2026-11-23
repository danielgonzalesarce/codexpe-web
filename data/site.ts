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
  instagramUrl: "https://www.instagram.com/codexpee2026/",
  tiktokUrl: "https://www.tiktok.com/@codexmoituu",
  facebookUrl: "https://www.facebook.com/profile.php?id=61596632768501",
  // TODO(Daniel): confirmar LinkedIn de la empresa
  linkedinCompanyUrl: "",
  // TODO(Daniel): confirmar año de fundación
  foundedYear: "",
  // TODO(Daniel): URL de calendario para agendar llamada de 20 minutos
  calendarUrl: "",
  // TODO(Daniel): tiempo de respuesta habitual (ej. "Respondemos en menos de 24 h")
  responseTime: "",
};

export type SocialNetworkId =
  | "whatsapp"
  | "instagram"
  | "tiktok"
  | "facebook"
  | "linkedin";

type SocialLink = {
  id: SocialNetworkId;
  label: string;
  url: string;
};

const allSocialLinks: SocialLink[] = [
  { id: "instagram", label: "Instagram", url: site.instagramUrl },
  { id: "tiktok", label: "TikTok", url: site.tiktokUrl },
  { id: "facebook", label: "Facebook", url: site.facebookUrl },
  { id: "linkedin", label: "LinkedIn", url: site.linkedinCompanyUrl },
];

export const socialLinks = allSocialLinks.filter(
  (item) => item.url.length > 0,
);
