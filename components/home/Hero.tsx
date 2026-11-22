"use client";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, FolderOpen } from "lucide-react";

const HERO_IMAGE = "/images/home/fondowebhome.png";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="inicio"
      className="relative flex flex-col overflow-hidden bg-white"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-7xl min-w-0 flex-col justify-center px-4 pb-8 pt-24 sm:px-6 sm:pb-10 sm:pt-28 lg:min-h-[100svh] lg:px-8 lg:pb-20 lg:pt-32">
        <motion.div
          className="w-full min-w-0 max-w-[26rem] lg:max-w-[32rem]"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        >
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-primary sm:text-[0.7rem] sm:tracking-[0.22em]">
            Agencia de software · Lima
          </p>

          <h1 className="mt-3 text-pretty font-display text-[clamp(1.85rem,8vw,3.35rem)] font-bold tracking-[-0.035em] text-text lg:leading-[1.1]">
            Software y páginas web que hacen{" "}
            <span className="text-accent">crecer</span> tu negocio
          </h1>

          <p className="mt-4 max-w-[24rem] text-pretty text-[0.95rem] leading-relaxed text-text-muted sm:text-[0.98rem]">
            Sitios, sistemas y apps a medida. Tú hablas con quien lo construye.
          </p>

          <div className="mt-7 flex w-full min-w-0 flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
            <Button
              href={getWhatsAppUrl()}
              size="md"
              className="w-full min-w-0 rounded-full px-5 shadow-glow sm:w-auto"
              onClick={() => trackEvent("click_whatsapp", { location: "hero" })}
            >
              <WhatsAppIcon size={18} />
              Cotizar por WhatsApp
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Button>
            <Button
              href="/proyectos"
              variant="secondary"
              size="md"
              className="w-full min-w-0 rounded-full bg-white/80 px-5 backdrop-blur-sm sm:w-auto"
            >
              <FolderOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              Ver proyectos
            </Button>
          </div>
        </motion.div>
      </div>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${HERO_IMAGE}?v=home`}
        alt="Laptop y smartphone con un proyecto web de CodexPe"
        width={1794}
        height={877}
        className="pointer-events-none relative aspect-[16/11] min-h-[12.5rem] w-full object-cover object-[78%_center] lg:absolute lg:inset-0 lg:z-0 lg:aspect-auto lg:h-full lg:min-h-0 lg:object-[52%_center]"
      />
    </section>
  );
}
