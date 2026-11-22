import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  className?: string;
  tone?: "soft" | "primary" | "dark";
};

const toneClass = {
  soft: "bg-primary-soft text-primary",
  primary: "bg-primary text-white",
  dark: "bg-white/10 text-dark-muted",
} as const;

export function Badge({
  children,
  className = "",
  tone = "soft",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-1 font-mono text-xs font-medium ${toneClass[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
