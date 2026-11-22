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
  const ruleClass = inverted ? "bg-white/20" : "bg-primary/25";

  return (
    <div
      className={`w-full min-w-0 ${centered ? "mx-auto max-w-2xl text-center" : "max-w-3xl text-left"} ${className}`}
    >
      <div
        className={`mb-4 flex items-center gap-3 ${centered ? "justify-center" : ""}`}
      >
        {index ? (
          <span
            className={`font-mono text-[11px] font-semibold tracking-[0.16em] ${eyeClass}`}
          >
            {index}
          </span>
        ) : null}
        <p
          className={`font-mono text-[11px] font-medium uppercase tracking-[0.2em] md:text-xs ${eyeClass}`}
        >
          {eyebrow}
        </p>
        <span
          className={`h-px min-w-8 flex-1 max-w-16 ${ruleClass} ${centered ? "max-w-10" : ""}`}
          aria-hidden="true"
        />
      </div>
      <Tag
        className={`text-pretty font-display text-[clamp(1.5rem,6.2vw,2.55rem)] font-bold tracking-[-0.03em] lg:leading-[1.12] ${titleClass}`}
      >
        {title}
      </Tag>
      {description ? (
        <p
          className={`mt-3 max-w-xl text-pretty text-base leading-relaxed ${descClass} ${centered ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
