"use client";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { ArrowRight, FolderOpen } from "lucide-react";

const HERO_IMAGE = "/images/home/fondowebhome.png";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] overflow-hidden bg-white"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${HERO_IMAGE}?v=home`}
        alt="Agencia de software CodexPe en Lima: páginas web, apps y sistemas a medida"
        width={1794}
        height={877}
        className="absolute inset-0 h-full w-full object-cover object-[68%_center] lg:object-[52%_center]"
      />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl items-center px-4 pb-20 pt-28 sm:px-6 md:pt-32 lg:px-8">
        <div className="max-w-[26rem] lg:max-w-[32rem]">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-primary">
            Agencia de software · Lima
          </p>

          <h1 className="mt-3 text-pretty font-display text-[clamp(2.15rem,4.8vw,3.35rem)] font-bold tracking-[-0.035em] text-text lg:leading-[1.1]">
            Software y páginas web que hacen{" "}
            <span className="text-accent">crecer</span> tu negocio
          </h1>

          <p className="mt-4 max-w-[24rem] text-pretty text-[0.98rem] leading-relaxed text-text-muted">
            Sitios, sistemas y apps a medida. Tú hablas con quien lo construye.
          </p>

          <div className="mt-8 flex flex-col items-start gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
            <Button
              href={getWhatsAppUrl()}
              size="md"
              className="rounded-full px-5 shadow-glow"
              onClick={() => trackEvent("click_whatsapp", { location: "hero" })}
            >
              <WhatsAppIcon size={18} />
              Cotizar por WhatsApp
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              href="/proyectos"
              variant="secondary"
              size="md"
              className="rounded-full bg-white/80 px-5 backdrop-blur-sm"
            >
              <FolderOpen className="h-4 w-4" aria-hidden="true" />
              Ver proyectos
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
