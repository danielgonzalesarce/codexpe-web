import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-white pb-16 pt-32">
      <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
        <p className="font-mono text-sm font-medium text-primary">404</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-text">
          Página no encontrada
        </h1>
        <p className="mt-4 text-text-muted">
          El enlace no existe o fue movido. Puedes volver al inicio o revisar
          nuestros servicios.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/">Ir al inicio</Button>
          <Button href="/servicios" variant="secondary">
            Ver servicios
          </Button>
          <Link
            href="/contacto"
            className="min-h-11 px-3 text-sm font-semibold text-primary"
          >
            Contacto
          </Link>
        </div>
      </div>
    </section>
  );
}
