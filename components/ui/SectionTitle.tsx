import type { ReactNode } from "react";

type SectionTitleProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  inverted?: boolean;
  index?: string;
  className?: string;
  as?: "h1" | "h2";
};

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  inverted = false,
  index,
  className = "",
  as: Tag = "h2",
}: SectionTitleProps) {
  const centered = align === "center";
  const titleClass = inverted ? "text-white" : "text-text";
  const descClass = inverted ? "text-dark-muted" : "text-text-muted";
  const eyeClass = inverted ? "text-sky-200" : "text-primary";
  const ruleClass = inverted ? "bg-white/25" : "bg-primary/35";
  const indexClass = inverted
    ? "bg-white text-dark"
    : "bg-primary text-white shadow-[0_8px_20px_rgba(10,102,255,0.28)]";

  return (
    <div className={`max-w-3xl ${centered ? "mx-auto text-center" : "text-left"} ${className}`}>
      <div
        className={`mb-4 flex items-center gap-3 ${centered ? "justify-center" : ""}`}
      >
        {index ? (
          <span
            className={`inline-flex h-8 min-w-8 items-center justify-center rounded-full px-2 font-mono text-[11px] font-semibold tracking-wide ${indexClass}`}
          >
            {index}
          </span>
        ) : null}
        <p
          className={`font-mono text-[11px] font-medium uppercase tracking-[0.18em] md:text-xs ${eyeClass}`}
        >
          {eyebrow}
        </p>
        <span
          className={`h-px w-8 sm:w-12 ${ruleClass} ${centered ? "" : "hidden sm:block"}`}
          aria-hidden="true"
        />
      </div>
      <Tag
        className={`text-balance font-display text-[clamp(1.7rem,5.4vw,2.85rem)] font-bold tracking-tight lg:leading-[1.12] ${titleClass}`}
      >
        {title}
      </Tag>
      {description ? (
        <p
          className={`mt-4 max-w-2xl text-pretty text-base leading-relaxed md:text-lg ${descClass} ${centered ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
