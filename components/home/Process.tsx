import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { processSteps } from "@/data/process";
import {
  Lightbulb,
  FileCheck2,
  PenTool,
  Code2,
  Rocket,
} from "lucide-react";

const stepIcons = [Lightbulb, FileCheck2, PenTool, Code2, Rocket] as const;

export function Process() {
  return (
    <section
      className="relative overflow-hidden bg-white section-y"
      id="proceso"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:gap-12">
          <Reveal>
            <SectionTitle
              index="04"
              eyebrow="Proceso"
              title={
                <>
                  Del primer mensaje al{" "}
                  <span className="text-accent">lanzamiento</span>
                </>
              }
            />
          </Reveal>
          <Reveal delay={0.05}>
            <p className="max-w-lg text-base leading-relaxed text-text-muted md:text-lg lg:justify-self-end lg:text-right">
              Un camino claro, con alcance y avances visibles en cada etapa.
              Sabes qué viene después — y cuánto cuesta — antes de empezar.
            </p>
          </Reveal>
        </div>

        <ol className="relative mt-12 space-y-4 md:mt-14 xl:hidden">
          <div
            className="absolute bottom-4 left-[1.35rem] top-4 w-px bg-gradient-to-b from-primary/40 via-border to-border"
            aria-hidden="true"
          />
          {processSteps.map((step, index) => {
            const Icon = stepIcons[index] ?? Code2;
            return (
              <Reveal key={step.step} delay={index * 0.04}>
                <li className="relative flex gap-4">
                  <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary-soft text-primary shadow-[0_10px_24px_rgba(10,102,255,0.12)]">
                    <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div className="flex-1 rounded-[20px] border border-border bg-white px-5 py-4 shadow-[0_12px_32px_rgba(15,23,42,0.05)]">
                    <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-primary">
                      Paso {String(step.step).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-text">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                      {step.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ol>

        <div className="relative mt-16 hidden overflow-hidden rounded-[28px] border border-border bg-white p-8 shadow-[0_24px_56px_rgba(10,102,255,0.06)] xl:block xl:p-10">
          <div
            className="pointer-events-none absolute inset-x-16 top-[4.25rem] h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent"
            aria-hidden="true"
          />
          <ol className="relative grid grid-cols-5 gap-5">
            {processSteps.map((step, index) => {
              const Icon = stepIcons[index] ?? Code2;
              return (
                <Reveal key={step.step} delay={index * 0.06}>
                  <li className="group flex flex-col items-center text-center">
                    <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary-soft text-primary shadow-xs transition-[transform,background-color,color,box-shadow] duration-300 group-hover:-translate-y-1 group-hover:border-primary group-hover:bg-primary group-hover:text-white group-hover:shadow-glow">
                      <Icon
                        className="h-5 w-5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </span>
                    <p className="mt-6 font-mono text-[11px] font-medium tracking-[0.14em] text-primary">
                      {String(step.step).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 font-display text-base font-semibold tracking-tight text-text">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-[12rem] text-sm leading-relaxed text-text-muted">
                      {step.description}
                    </p>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
