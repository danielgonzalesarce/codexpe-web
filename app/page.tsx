import { Clients } from "@/components/home/Clients";
import { Faq } from "@/components/home/Faq";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { Plans } from "@/components/home/Plans";
import { Process } from "@/components/home/Process";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { TechStrip } from "@/components/home/TechStrip";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyUs } from "@/components/home/WhyUs";
import { JsonLd } from "@/components/JsonLd";
import {
  getOrganizationSchema,
  getProfessionalServiceSchema,
} from "@/lib/schema";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Agencia de Software en Lima | Páginas Web y Apps | CodexPe",
  },
  description:
    "Agencia de software en Lima: páginas web, sistemas y APIs a medida, apps Android, iOS y web, y automatización con IA para empresas en Perú.",
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[getProfessionalServiceSchema(), getOrganizationSchema()]}
      />
      <Hero />
      <TechStrip />
      <Clients />
      <ServicesGrid />
      <FeaturedProjects />
      <WhyUs />
      <Process />
      <Plans />
      <Testimonials />
      <Faq />
      <FinalCta />
    </>
  );
}
