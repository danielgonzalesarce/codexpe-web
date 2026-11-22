"use client";

import { getTechIcon } from "@/components/icons/TechIcons3D";

type TechStackPanelProps = {
  items: string[];
};

export function TechStackPanel({ items }: TechStackPanelProps) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((name) => {
        const Icon = getTechIcon(name);
        return (
          <li
            key={name}
            className="group flex items-center gap-4 rounded-[20px] border border-border/90 bg-white px-4 py-4 shadow-[0_12px_32px_rgba(15,23,42,0.04)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-[0_18px_40px_rgba(15,23,42,0.07)]"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-border/80 bg-[linear-gradient(160deg,#f8fafc_0%,#ffffff_100%)] transition-transform duration-300 group-hover:scale-[1.04]">
              {Icon ? (
                Icon({ size: 40 })
              ) : (
                <span className="font-mono text-xs font-bold text-primary">
                  {name.slice(0, 2).toUpperCase()}
                </span>
              )}
            </span>
            <div className="min-w-0">
              <p className="font-display text-base font-semibold tracking-tight text-text">
                {name}
              </p>
              <p className="mt-0.5 text-xs text-text-muted">En producción</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
