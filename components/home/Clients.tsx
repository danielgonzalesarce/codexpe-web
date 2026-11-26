import { Reveal } from "@/components/ui/Reveal";
import { clients } from "@/data/clients";
import { ArrowUpRight } from "lucide-react";

export function Clients() {
  return (
    <section
      className="relative overflow-hidden border-y border-border bg-white"
      id="clientes"
    >
      <div className="relative mx-auto w-full max-w-6xl min-w-0 px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <Reveal>
          <div className="mb-8 flex flex-col gap-2 sm:mb-10 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
                Clientes
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.35rem,4vw,1.85rem)] font-bold tracking-[-0.03em] text-text">
                Con quienes trabajamos
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-text-muted sm:text-right">
              Marcas reales en Lima. El de Aceros Marín abre su sitio.
            </p>
          </div>
        </Reveal>

        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 sm:gap-x-8 sm:gap-y-0">
          {clients.map((client, index) => {
            const inner = (
              <>
                <span className="flex h-[4.75rem] w-full items-center justify-center sm:h-20">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={encodeURI(client.logo)}
                    alt={client.name}
                    className={`max-h-full w-auto max-w-[11.5rem] object-contain ${
                      client.name === "Angular Layers Corp."
                        ? ""
                        : "[filter:drop-shadow(0_1px_1px_rgba(10,18,32,0.18))]"
                    }`}
                  />
                </span>
                <span className="mt-3 flex items-center justify-center gap-1 text-center text-[13px] font-medium text-text">
                  {client.name}
                  {client.href ? (
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-primary"
                      aria-hidden="true"
                    />
                  ) : null}
                </span>
              </>
            );

            return (
              <li
                key={client.name}
                className="min-w-0 border-border sm:border-l sm:pl-8 sm:first:border-l-0 sm:first:pl-0"
              >
                <Reveal delay={index * 0.04}>
                  {client.href ? (
                    <a
                      href={client.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col items-center outline-none transition-opacity hover:opacity-80"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="flex flex-col items-center">{inner}</div>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
