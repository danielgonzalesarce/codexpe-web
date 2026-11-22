"use client";

import Image from "next/image";
import Link from "next/link";
import type { MouseEvent } from "react";

const LOGO_SRC = "/images/logo/logo-agencia-transparent.png";
const LOGO_LIGHT_SRC = "/images/logo/logo-agencia-light.png";

type LogoProps = {
  className?: string;
  href?: string;
  inverted?: boolean;
  variant?: "compact" | "stacked";
};

export function Logo({
  className = "",
  href = "/#inicio",
  inverted = false,
  variant = "compact",
}: LogoProps) {
  const isStacked = variant === "stacked";
  const height = isStacked ? 72 : 44;
  const width = Math.round(height * (866 / 288));
  const src = inverted ? LOGO_LIGHT_SRC : LOGO_SRC;
  const maxWidth = isStacked ? 360 : 220;

  function goToStart(event: MouseEvent<HTMLAnchorElement>) {
    if (href !== "/#inicio") return;
    if (typeof window === "undefined") return;
    if (window.location.pathname !== "/" && window.location.pathname !== "") {
      return;
    }
    const inicio = document.getElementById("inicio");
    if (!inicio) return;
    event.preventDefault();
    inicio.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", "/#inicio");
  }

  return (
    <Link
      href={href}
      onClick={goToStart}
      className={`inline-flex min-w-0 shrink items-center no-underline ${
        isStacked ? "flex-col items-start gap-2.5" : ""
      } ${className}`}
      aria-label="CodexPe — Inicio"
    >
      <Image
        src={src}
        alt="CodexPe Software"
        width={width}
        height={height}
        sizes={`(max-width: 640px) 168px, ${maxWidth}px`}
        className={
          isStacked
            ? "h-[56px] w-auto max-w-[min(100%,280px)] object-contain object-left sm:h-[72px] sm:max-w-[360px]"
            : "h-9 w-auto max-w-[min(168px,52vw)] object-contain object-left sm:h-11 sm:max-w-[220px]"
        }
        style={{ width: "auto", height: "auto" }}
        priority
      />
      {variant === "stacked" ? (
        <span
          className={`text-[0.7rem] font-medium uppercase tracking-[0.28em] ${
            inverted ? "text-dark-muted" : "text-text-muted"
          }`}
        >
          Lima, Perú
        </span>
      ) : null}
    </Link>
  );
}
