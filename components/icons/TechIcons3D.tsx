/**
 * Iconos tech con volumen SVG (estudio / satinado).
 * Representaciones abstractas — no deforman logos oficiales.
 */

"use client";

import { useId, type ReactNode } from "react";

type IconProps = {
  className?: string;
  size?: number;
};

function Frame({
  children,
  size = 48,
  className = "",
}: {
  children: ReactNode;
  size?: number;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const baseId = `tech-base-${uid}`;
  const shadowId = `tech-shadow-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={baseId} x1="12" y1="8" x2="52" y2="56">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#e8eef8" />
        </linearGradient>
        <filter id={shadowId} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodOpacity="0.12" />
        </filter>
      </defs>
      <rect
        x="6"
        y="8"
        width="52"
        height="48"
        rx="14"
        fill={`url(#${baseId})`}
        filter={`url(#${shadowId})`}
      />
      <rect
        x="6"
        y="8"
        width="52"
        height="48"
        rx="14"
        stroke="#d8dee8"
        strokeOpacity="0.9"
      />
      <path
        d="M14 14h36a6 6 0 0 1 6 6v4H8v-4a6 6 0 0 1 6-6Z"
        fill="white"
        fillOpacity="0.55"
      />
      {children}
    </svg>
  );
}

export function IconNextjs({ size = 48, className }: IconProps) {
  return (
    <Frame size={size} className={className}>
      <circle cx="32" cy="34" r="12" fill="#0a1220" />
      <path
        d="M27 40V28h3.2l5.6 8.2V28H39v12h-3.1l-5.7-8.3V40H27Z"
        fill="white"
      />
    </Frame>
  );
}

export function IconReact({ size = 48, className }: IconProps) {
  return (
    <Frame size={size} className={className}>
      <ellipse
        cx="32"
        cy="34"
        rx="14"
        ry="5.5"
        stroke="#0a8fbf"
        strokeWidth="1.6"
        fill="none"
        transform="rotate(60 32 34)"
      />
      <ellipse
        cx="32"
        cy="34"
        rx="14"
        ry="5.5"
        stroke="#0a8fbf"
        strokeWidth="1.6"
        fill="none"
        transform="rotate(-60 32 34)"
      />
      <ellipse
        cx="32"
        cy="34"
        rx="14"
        ry="5.5"
        stroke="#0a8fbf"
        strokeWidth="1.6"
        fill="none"
      />
      <circle cx="32" cy="34" r="3.2" fill="#0a8fbf" />
    </Frame>
  );
}

export function IconTypescript({ size = 48, className }: IconProps) {
  return (
    <Frame size={size} className={className}>
      <rect x="18" y="22" width="28" height="24" rx="5" fill="#3178c6" />
      <path
        d="M27.5 30.5h9v2.4h-3.2V42h-2.6V32.9h-3.2v-2.4Z"
        fill="white"
      />
      <path
        d="M38.2 36.2c.3.2.7.4 1.2.5.5.1.9 0 1.1-.3.2-.2.2-.5 0-.7-.2-.2-.6-.4-1.3-.6-1.1-.3-1.9-.8-2.3-1.5-.4-.6-.4-1.4 0-2.1.4-.7 1.2-1.2 2.3-1.3.9-.1 1.8.1 2.6.5l-.7 2.1c-.4-.2-.8-.4-1.2-.4-.4 0-.6.1-.8.3-.1.2-.1.3 0 .5.2.2.6.4 1.4.6 1.1.3 1.9.8 2.3 1.5.4.7.4 1.5-.1 2.2-.5.8-1.4 1.2-2.6 1.3-1.1.1-2.1-.2-3-.7l.8-2.1Z"
        fill="white"
      />
    </Frame>
  );
}

export function IconTailwind({ size = 48, className }: IconProps) {
  return (
    <Frame size={size} className={className}>
      <path
        d="M20 36c2.5-6 5.8-9 10-9 2.8 0 4.5 1.4 6.5 4.2 1.3 1.8 2.4 2.5 3.5 2.5 1.4 0 2.7-.9 4-2.7-2.5 6-5.8 9-10 9-2.8 0-4.5-1.4-6.5-4.2-1.3-1.8-2.4-2.5-3.5-2.5-1.4 0-2.7.9-4 2.7Z"
        fill="#0ea5e9"
      />
      <path
        d="M20 28c2.5-6 5.8-9 10-9 2.8 0 4.5 1.4 6.5 4.2 1.3 1.8 2.4 2.5 3.5 2.5 1.4 0 2.7-.9 4-2.7-2.5 6-5.8 9-10 9-2.8 0-4.5-1.4-6.5-4.2-1.3-1.8-2.4-2.5-3.5-2.5-1.4 0-2.7.9-4 2.7Z"
        fill="#38bdf8"
        fillOpacity="0.85"
      />
    </Frame>
  );
}

export function IconSupabase({ size = 48, className }: IconProps) {
  return (
    <Frame size={size} className={className}>
      <path
        d="M36.5 18.5 22 40.2c-.7 1.1.1 2.5 1.4 2.5h8.3c.9 0 1.7-.5 2.1-1.3L42.5 23c.7-1.2-.2-2.7-1.6-2.7h-2.8c-.6 0-1.1.3-1.4.7l-.2.5Z"
        fill="#3ecf8e"
      />
      <path
        d="M27.5 45.5 42 23.8c.7-1.1-.1-2.5-1.4-2.5h-8.3c-.9 0-1.7.5-2.1 1.3L21.5 41c-.7 1.2.2 2.7 1.6 2.7h2.8c.6 0 1.1-.3 1.4-.7l.2-.5Z"
        fill="#3ecf8e"
        fillOpacity="0.45"
      />
    </Frame>
  );
}

export function IconPostgres({ size = 48, className }: IconProps) {
  return (
    <Frame size={size} className={className}>
      <ellipse cx="32" cy="24" rx="11" ry="5" fill="#336791" />
      <path
        d="M21 24v12c0 2.8 4.9 5 11 5s11-2.2 11-5V24"
        fill="#4a7fa5"
      />
      <ellipse cx="32" cy="36" rx="11" ry="5" fill="#336791" />
      <ellipse cx="32" cy="30" rx="11" ry="5" fill="#2a5578" fillOpacity="0.35" />
      <path
        d="M28 22.5c0 1.2 1.8 2.2 4 2.2s4-1 4-2.2"
        stroke="white"
        strokeOpacity="0.5"
        strokeWidth="1.2"
        fill="none"
      />
    </Frame>
  );
}

export function IconNode({ size = 48, className }: IconProps) {
  return (
    <Frame size={size} className={className}>
      <path
        d="M32 18 44 25v14L32 46 20 39V25L32 18Z"
        fill="#5fa04e"
      />
      <path
        d="M32 22.5 39.5 27v10L32 41.5 24.5 37V27L32 22.5Z"
        fill="#7bc86a"
      />
      <path
        d="M29.5 28.5h5v2.2h-2.6V38h-2.4V28.5Z"
        fill="white"
      />
    </Frame>
  );
}

export function IconKotlin({ size = 48, className }: IconProps) {
  return (
    <Frame size={size} className={className}>
      <defs>
        <linearGradient id="kt-grad" x1="18" y1="18" x2="46" y2="46">
          <stop stopColor="#e44857" />
          <stop offset="0.5" stopColor="#c711e1" />
          <stop offset="1" stopColor="#7f52ff" />
        </linearGradient>
      </defs>
      <rect x="18" y="20" width="28" height="28" rx="4" fill="url(#kt-grad)" />
      <path d="M20 22h12L20 34V22Z" fill="white" fillOpacity="0.95" />
      <path d="M34 22 20 36v10h12l14-14V22H34Z" fill="white" fillOpacity="0.85" />
    </Frame>
  );
}

export function IconAndroid({ size = 48, className }: IconProps) {
  return (
    <Frame size={size} className={className}>
      <path
        d="M24 28c0-4.4 3.6-8 8-8s8 3.6 8 8v12H24V28Z"
        fill="#3ddc84"
      />
      <rect x="20" y="30" width="4" height="10" rx="2" fill="#3ddc84" />
      <rect x="40" y="30" width="4" height="10" rx="2" fill="#3ddc84" />
      <rect x="27" y="40" width="3.5" height="6" rx="1.5" fill="#3ddc84" />
      <rect x="33.5" y="40" width="3.5" height="6" rx="1.5" fill="#3ddc84" />
      <circle cx="28.5" cy="26" r="1.3" fill="#0a1220" />
      <circle cx="35.5" cy="26" r="1.3" fill="#0a1220" />
      <path
        d="M26 18.5 28.2 22M38 18.5 35.8 22"
        stroke="#3ddc84"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </Frame>
  );
}

export function IconVercel({ size = 48, className }: IconProps) {
  return (
    <Frame size={size} className={className}>
      <path d="M32 22 44 44H20L32 22Z" fill="#0a1220" />
      <path d="M32 26.5 40.2 41H23.8L32 26.5Z" fill="white" fillOpacity="0.2" />
    </Frame>
  );
}

export function IconFirebase({ size = 48, className }: IconProps) {
  return (
    <Frame size={size} className={className}>
      <path
        d="M22 42 28.5 20.5 32.2 30.2 22 42Z"
        fill="#FFA000"
      />
      <path
        d="M22 42 42 42 34.2 18.5 32.2 30.2 22 42Z"
        fill="#F57C00"
      />
      <path
        d="M34.2 18.5 31.5 13.2c-.4-.8-1.5-.8-1.9 0L28.5 20.5 34.2 18.5Z"
        fill="#FFCA28"
      />
      <path
        d="M22 42 28.5 20.5 34.2 18.5 22 42Z"
        fill="#FFA000"
        fillOpacity="0.55"
      />
    </Frame>
  );
}

export function IconGitHub({ size = 48, className }: IconProps) {
  return (
    <Frame size={size} className={className}>
      <circle cx="32" cy="33" r="13" fill="#24292f" />
      <path
        d="M32 22c-6.1 0-11 4.9-11 11 0 4.9 3.2 9 7.5 10.4.5.1.7-.2.7-.5v-1.8c-3.1.7-3.7-1.5-3.7-1.5-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.4-.3-5-1.2-5-5.4 0-1.2.4-2.2 1.1-2.9-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 1.1a10.4 10.4 0 0 1 5.4 0c2.1-1.4 3-1.1 3-1.1.6 1.5.2 2.6.1 2.9.7.8 1.1 1.7 1.1 2.9 0 4.2-2.6 5.1-5 5.4.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A11 11 0 0 0 43 33c0-6.1-4.9-11-11-11Z"
        fill="white"
      />
    </Frame>
  );
}

export function IconAiApi({ size = 48, className }: IconProps) {
  return (
    <Frame size={size} className={className}>
      <circle cx="32" cy="33" r="10" fill="#0a66ff" fillOpacity="0.15" stroke="#0a66ff" strokeWidth="1.5" />
      <circle cx="32" cy="33" r="4" fill="#0a66ff" />
      <circle cx="32" cy="20" r="2.2" fill="#93c5fd" />
      <circle cx="44" cy="33" r="2.2" fill="#93c5fd" />
      <circle cx="32" cy="46" r="2.2" fill="#93c5fd" />
      <circle cx="20" cy="33" r="2.2" fill="#93c5fd" />
      <path
        d="M32 22.2v6.5M39.8 33h-6.5M32 39.8v-6.5M24.2 33h6.5"
        stroke="#0a66ff"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </Frame>
  );
}

export const techCatalog = [
  {
    category: "Frontend",
    items: [
      { name: "Next.js", Icon: IconNextjs },
      { name: "React", Icon: IconReact },
      { name: "TypeScript", Icon: IconTypescript },
      { name: "Tailwind CSS", Icon: IconTailwind },
    ],
  },
  {
    category: "Backend / Datos",
    items: [
      { name: "Supabase", Icon: IconSupabase },
      { name: "PostgreSQL", Icon: IconPostgres },
      { name: "Node.js", Icon: IconNode },
      { name: "Firebase", Icon: IconFirebase },
    ],
  },
  {
    category: "Mobile",
    items: [
      { name: "Kotlin", Icon: IconKotlin },
      { name: "Android", Icon: IconAndroid },
    ],
  },
  {
    category: "IA / Infra",
    items: [
      { name: "APIs de IA", Icon: IconAiApi },
      { name: "Vercel", Icon: IconVercel },
      { name: "GitHub", Icon: IconGitHub },
    ],
  },
] as const;

export type TechIconComponent = (props: IconProps) => ReactNode;

export const techIconsByName: Record<string, TechIconComponent> = {
  "Next.js": IconNextjs,
  React: IconReact,
  TypeScript: IconTypescript,
  "Tailwind CSS": IconTailwind,
  Tailwind: IconTailwind,
  Supabase: IconSupabase,
  PostgreSQL: IconPostgres,
  Postgres: IconPostgres,
  "Node.js": IconNode,
  Node: IconNode,
  Kotlin: IconKotlin,
  Android: IconAndroid,
  "APIs de IA": IconAiApi,
  IA: IconAiApi,
  Vercel: IconVercel,
  GitHub: IconGitHub,
  Firebase: IconFirebase,
};

export function getTechIcon(name: string): TechIconComponent | null {
  return techIconsByName[name] ?? null;
}
