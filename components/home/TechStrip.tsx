"use client";

import { techCatalog } from "@/components/icons/TechIcons3D";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function TechStrip() {
  return (
    <section
      className="relative overflow-hidden border-y border-border bg-white section-y"
      id="tecnologias"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            eyebrow="Stack"
            align="center"
            className="mx-auto"
            title={
              <>
                Tecnología con la que{" "}
                <span className="text-accent">construimos</span>
              </>
            }
            description="Next.js, TypeScript, Supabase y más: las herramientas que usamos en proyectos reales."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-12 overflow-hidden rounded-[22px] border border-border bg-white shadow-[0_20px_48px_rgba(10,102,255,0.06)] md:mt-14">
            <div className="grid divide-y divide-border sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
              {techCatalog.map((group) => (
                <div key={group.category} className="p-6 sm:p-7">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
                    {group.category}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {group.items.map(({ name, Icon }) => (
                      <li key={name}>
                        <div className="tech-tilt group flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-primary-soft/70">
                          <span className="shrink-0 drop-shadow-sm transition-transform duration-200 group-hover:scale-[1.04]">
                            <Icon size={40} />
                          </span>
                          <span className="font-display text-sm font-semibold tracking-tight text-text">
                            {name}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-text-muted">
            Elegimos estas herramientas porque entregan velocidad, seguridad y
            mantenibilidad en producción — no porque estén de moda.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
