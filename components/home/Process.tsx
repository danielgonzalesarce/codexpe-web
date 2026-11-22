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
      <div className="relative mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            index="05"
            eyebrow="Proceso"
            title={
              <>
                Del primer mensaje al{" "}
                <span className="text-accent">lanzamiento</span>
              </>
            }
            description="Un camino claro, con alcance y avances visibles. Sabes qué sigue — y cuánto cuesta — antes de empezar."
          />
        </Reveal>

        <Reveal className="relative mt-12 w-full min-w-0 md:mt-14">
          <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            <span
              className="pointer-events-none absolute left-8 right-8 top-6 hidden h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent lg:block"
              aria-hidden="true"
            />
            {processSteps.map((step, index) => {
              const Icon = stepIcons[index] ?? Code2;
              return (
                <li key={step.step} className="relative min-w-0">
                  <span className="relative z-10 mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-primary/20 bg-white text-primary shadow-[0_10px_24px_rgba(10,102,255,0.12)]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-primary">
                    {String(step.step).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-text">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
