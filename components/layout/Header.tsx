"use client";

import { Logo } from "@/components/Logo";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Button } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";
import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

const homeSectionIds = [
  "inicio",
  "servicios",
  "proyectos",
  "proceso",
  "planes",
] as const;

const navItems = [
  { id: "inicio", href: "/#inicio", label: "Inicio" },
  { id: "servicios", href: "/servicios", label: "Servicios" },
  { id: "proyectos", href: "/proyectos", label: "Proyectos" },
  { id: "proceso", href: "/#proceso", label: "Proceso" },
  { id: "planes", href: "/#planes", label: "Planes" },
  { id: "nosotros", href: "/nosotros", label: "Nosotros" },
] as const;

type NavId = (typeof navItems)[number]["id"];

function resolveActiveFromPath(pathname: string, hash: string): NavId | null {
  if (pathname.startsWith("/nosotros")) return "nosotros";
  if (pathname.startsWith("/servicios")) return "servicios";
  if (pathname.startsWith("/proyectos")) return "proyectos";
  if (pathname.startsWith("/contacto") || pathname.startsWith("/privacidad")) {
    return null;
  }
  if (pathname === "/" || pathname === "") {
    const id = hash.replace("#", "") as NavId;
    if (homeSectionIds.includes(id as (typeof homeSectionIds)[number])) {
      return id;
    }
    return "inicio";
  }
  return null;
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<NavId | null>("inicio");
  const menuId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScrollChrome = () => setScrolled(window.scrollY > 8);
    onScrollChrome();
    window.addEventListener("scroll", onScrollChrome, { passive: true });
    return () => window.removeEventListener("scroll", onScrollChrome);
  }, []);

  useEffect(() => {
    const syncFromLocation = () => {
      setActive(resolveActiveFromPath(pathname, window.location.hash));
    };
    syncFromLocation();
    window.addEventListener("hashchange", syncFromLocation);
    return () => window.removeEventListener("hashchange", syncFromLocation);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;

    const onScrollSpy = () => {
      const offset = 140;
      let next: NavId = "inicio";

      for (const id of homeSectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) next = id;
      }

      setActive(next);
    };

    onScrollSpy();
    window.addEventListener("scroll", onScrollSpy, { passive: true });
    return () => window.removeEventListener("scroll", onScrollSpy);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-4 sm:pt-4">
      <div
        className={`pointer-events-auto mx-auto flex max-w-6xl min-w-0 items-center justify-between gap-2 rounded-full border px-2.5 py-2 transition-all duration-200 sm:gap-3 sm:px-4 sm:py-2.5 lg:gap-4 lg:px-5 ${
          scrolled || open
            ? "border-border/80 bg-white/90 shadow-card backdrop-blur-xl"
            : "border-white/70 bg-white/80 shadow-soft backdrop-blur-xl"
        }`}
      >
        <Logo />

        <nav
          className="hidden min-w-0 items-center gap-0 lg:flex"
          aria-label="Principal"
        >
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative rounded-full px-2.5 py-2 text-[13px] font-medium transition-colors xl:px-3.5 xl:text-sm ${
                  isActive
                    ? "text-primary"
                    : "text-text-muted hover:bg-primary-soft/60 hover:text-text"
                }`}
                onClick={() => setActive(item.id)}
              >
                {item.label}
                <span
                  className={`absolute inset-x-3.5 bottom-1 h-[3px] rounded-full bg-primary shadow-[0_0_8px_rgba(10,102,255,0.45)] transition-opacity duration-200 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <SocialLinks size="sm" className="shrink-0" />
          <div className="hidden shrink-0 lg:block">
            <Button
              href="/contacto"
              size="sm"
              className="rounded-full px-5"
              onClick={() => trackEvent("click_cotizar", { location: "header" })}
            >
              Cotizar proyecto
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-border text-text lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id={menuId}
          ref={panelRef}
          className="pointer-events-auto mx-auto mt-2 max-w-6xl overflow-hidden rounded-[24px] border border-border/80 bg-white/95 shadow-card backdrop-blur-xl lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
        >
          <div className="flex flex-col gap-1 px-4 py-4">
            <button
              ref={closeButtonRef}
              type="button"
              className="sr-only"
              onClick={() => setOpen(false)}
            >
              Cerrar menú
            </button>
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-xl px-3 py-3 text-base font-medium ${
                    isActive ? "bg-primary-soft text-primary" : "text-text"
                  }`}
                  onClick={() => {
                    setActive(item.id);
                    setOpen(false);
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 flex items-center justify-between gap-3 px-1">
              <p className="text-sm font-medium text-text-muted">Redes</p>
              <SocialLinks size="sm" />
            </div>
            <Button
              href="/contacto"
              className="mt-2 w-full rounded-full"
              onClick={() => {
                trackEvent("click_cotizar", { location: "header_mobile" });
                setOpen(false);
              }}
            >
              Cotizar proyecto
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
