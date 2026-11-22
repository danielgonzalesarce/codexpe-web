import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Logo } from "@/components/Logo";
import { services } from "@/data/services";
import { site, socialLinks } from "@/data/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import Link from "next/link";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-dark text-white">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_at_top,rgba(10,102,255,0.12),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:px-8 lg:py-20">
        <div className="lg:col-span-1">
          <Logo inverted variant="stacked" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-dark-muted">
            {site.description}
          </p>
          <p className="mt-4 inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium tracking-wide text-dark-muted">
            Agencia de software · Lima, Perú
          </p>
        </div>

        <div>
          <p className="font-display text-sm font-semibold tracking-tight text-white">
            Servicios
          </p>
          <ul className="mt-4 space-y-2.5">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/servicios/${service.slug}`}
                  className="text-sm text-dark-muted transition-colors hover:text-white"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-semibold tracking-tight text-white">
            Explorar
          </p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link
                href="/proyectos"
                className="text-sm text-dark-muted transition-colors hover:text-white"
              >
                Proyectos
              </Link>
            </li>
            <li>
              <Link
                href="/#proceso"
                className="text-sm text-dark-muted transition-colors hover:text-white"
              >
                Proceso
              </Link>
            </li>
            <li>
              <Link
                href="/#planes"
                className="text-sm text-dark-muted transition-colors hover:text-white"
              >
                Planes
              </Link>
            </li>
            <li>
              <Link
                href="/contacto"
                className="text-sm text-dark-muted transition-colors hover:text-white"
              >
                Cotizar
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-semibold tracking-tight text-white">
            Contacto
          </p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link
                href="/nosotros"
                className="text-sm text-dark-muted transition-colors hover:text-white"
              >
                Nosotros
              </Link>
            </li>
            <li>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-dark-muted transition-colors hover:text-white"
              >
                <WhatsAppIcon size={16} />
                WhatsApp: {site.whatsappDisplay}
              </a>
            </li>
            {site.email ? (
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-sm text-dark-muted transition-colors hover:text-white"
                >
                  {site.email}
                </a>
              </li>
            ) : null}
            <li className="text-sm text-dark-muted">{site.location}</li>
          </ul>

          {socialLinks.length > 0 ? (
            <ul className="mt-5 flex flex-wrap gap-3">
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-dark-muted transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-dark-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {year} {site.name}
          </p>
          <Link
            href="/privacidad"
            className="transition-colors hover:text-white"
          >
            Política de privacidad
          </Link>
        </div>
      </div>
    </footer>
  );
}
