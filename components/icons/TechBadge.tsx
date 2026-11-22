"use client";

import { getTechIcon } from "@/components/icons/TechIcons3D";

type TechBadgeProps = {
  name: string;
  size?: "sm" | "md";
  className?: string;
};

const sizeMap = {
  sm: { icon: 18, pad: "gap-1.5 px-2 py-1 text-[11px]", radius: "rounded-md" },
  md: {
    icon: 22,
    pad: "gap-2 px-3 py-1.5 text-[12px]",
    radius: "rounded-full",
  },
} as const;

export function TechBadge({ name, size = "md", className = "" }: TechBadgeProps) {
  const Icon = getTechIcon(name);
  const s = sizeMap[size];

  return (
    <span
      className={`inline-flex items-center border border-border/90 bg-white font-mono font-medium text-text shadow-xs ${s.radius} ${s.pad} ${className}`}
    >
      {Icon ? (
        <span className="shrink-0 drop-shadow-sm">{Icon({ size: s.icon })}</span>
      ) : null}
      {name}
    </span>
  );
}

type TechBadgeListProps = {
  items: string[];
  size?: "sm" | "md";
  className?: string;
  itemClassName?: string;
};

export function TechBadgeList({
  items,
  size = "md",
  className = "",
  itemClassName = "",
}: TechBadgeListProps) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((tech) => (
        <li key={tech}>
          <TechBadge name={tech} size={size} className={itemClassName} />
        </li>
      ))}
    </ul>
  );
}
