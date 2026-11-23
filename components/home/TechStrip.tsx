"use client";

import {
  techCatalog,
  type TechIconComponent,
} from "@/components/icons/TechIcons3D";
import { Reveal } from "@/components/ui/Reveal";
import { useReducedMotion } from "framer-motion";

type Tool = { name: string; Icon: TechIconComponent };

const tools: Tool[] = techCatalog.flatMap((group) =>
  group.items.map((item) => ({
    name: item.name,
    Icon: item.Icon,
  })),
);

export function TechStrip() {
  const reduceMotion = useReducedMotion();
  const row = tools.map(({ name, Icon }) => (
    <li
      key={name}
      className="flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-white/80 px-4 py-2 text-sm font-medium text-text shadow-xs backdrop-blur-[2px]"
    >
      <span className="shrink-0">
        <Icon size={28} />
      </span>
      {name}
    </li>
  ));

  return (
    <section
      className="relative overflow-hidden bg-white py-12 md:py-16"
      id="tecnologias"
    >
      <div className="relative mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
            01 · Con qué construimos
          </p>
        </Reveal>
      </div>
      <Reveal delay={0.06} className="relative mt-6 w-full min-w-0">
        {reduceMotion ? (
          <ul className="mx-auto flex w-full max-w-6xl min-w-0 flex-wrap justify-center gap-3 px-4 sm:px-6 lg:px-8">
            {row}
          </ul>
        ) : (
          <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
            <ul className="marquee-track gap-3 px-4">
              {row}
              {tools.map(({ name, Icon }) => (
                <li
                  key={`${name}-dup`}
                  className="flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-white/80 px-4 py-2 text-sm font-medium text-text shadow-xs backdrop-blur-[2px]"
                  aria-hidden="true"
                >
                  <span className="shrink-0">
                    <Icon size={28} />
                  </span>
                  {name}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Reveal>
    </section>
  );
}
