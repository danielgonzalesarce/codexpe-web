import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { clients } from "@/data/clients";
import { ArrowUpRight } from "lucide-react";

export function Clients() {
  return (
    <section
      className="relative overflow-hidden bg-white section-y"
      id="clientes"
    >
      <div className="relative mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            eyebrow="Clientes"
            title={
              <>
                Empresas con las que venimos{" "}
                <span className="text-accent">trabajando</span>
              </>
            }
            description="Marcas con las que construimos o estamos en proceso. Aceros Marín ya está en línea: entra desde su logo."
          />
        </Reveal>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {clients.map((client, index) => {
            const card = (
              <span className="relative flex h-28 w-full items-center justify-center overflow-hidden rounded-[20px] bg-[#0a1220] px-5 sm:h-32 sm:rounded-[24px] sm:px-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={encodeURI(client.logo)}
                  alt={client.name}
                  className={`max-h-16 w-auto max-w-[min(100%,11rem)] object-contain sm:max-h-[4.5rem] ${
                    client.name === "Angular Layers Corp."
                      ? "brightness-150 contrast-125"
                      : ""
                  }`}
                />
                {client.href ? (
                  <span className="absolute right-3 top-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white">
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                ) : null}
              </span>
            );

            return (
              <li key={client.name}>
                <Reveal delay={index * 0.04} className="h-full">
                  {client.href ? (
                    <a
                      href={client.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      {card}
                    </a>
                  ) : (
                    <div className="h-full">{card}</div>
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
