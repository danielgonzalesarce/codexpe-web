"use client";

import type { Service } from "@/data/services";
import { motion, useReducedMotion } from "framer-motion";

type VisualProps = {
  className?: string;
};

const floatTransition = {
  duration: 3.2,
  repeat: Infinity,
  repeatType: "mirror" as const,
  ease: "easeInOut" as const,
};

/** Browser / laptop 3D — páginas web */
export function VisualWeb({ className = "" }: VisualProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 200 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      animate={
        reduceMotion
          ? undefined
          : { y: [0, -6, 0], rotate: [0, 0.6, 0] }
      }
      transition={{ ...floatTransition, duration: 3.6 }}
    >
      <defs>
        <linearGradient id="sv-web-body" x1="20" y1="10" x2="180" y2="120">
          <stop stopColor="#e8eef8" />
          <stop offset="1" stopColor="#c5cedd" />
        </linearGradient>
        <linearGradient id="sv-web-screen" x1="40" y1="28" x2="160" y2="100">
          <stop stopColor="#0a1628" />
          <stop offset="1" stopColor="#123056" />
        </linearGradient>
        <filter id="sv-web-shadow" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodOpacity="0.18" />
        </filter>
      </defs>
      <motion.ellipse
        cx="100"
        cy="128"
        rx="70"
        ry="8"
        fill="#0a1220"
        fillOpacity="0.08"
        animate={reduceMotion ? undefined : { rx: [70, 62, 70], opacity: [0.08, 0.05, 0.08] }}
        transition={{ ...floatTransition, duration: 3.6 }}
      />
      <g filter="url(#sv-web-shadow)">
        <rect x="28" y="18" width="144" height="92" rx="10" fill="url(#sv-web-body)" />
        <rect x="36" y="26" width="128" height="72" rx="6" fill="url(#sv-web-screen)" />
        <circle cx="44" cy="22" r="2" fill="#FF5F57" />
        <circle cx="52" cy="22" r="2" fill="#FEBC2E" />
        <circle cx="60" cy="22" r="2" fill="#28C840" />
        <motion.rect
          x="44"
          y="38"
          width="48"
          height="6"
          rx="2"
          fill="#0a66ff"
          fillOpacity="0.9"
          animate={reduceMotion ? undefined : { opacity: [0.7, 1, 0.7] }}
          transition={{ ...floatTransition, duration: 2.4 }}
        />
        <rect x="44" y="50" width="72" height="4" rx="1.5" fill="white" fillOpacity="0.25" />
        <rect x="44" y="58" width="56" height="4" rx="1.5" fill="white" fillOpacity="0.15" />
        <rect x="44" y="72" width="36" height="16" rx="3" fill="white" fillOpacity="0.12" />
        <rect x="86" y="72" width="36" height="16" rx="3" fill="white" fillOpacity="0.08" />
        <rect x="128" y="72" width="28" height="16" rx="3" fill="#0a66ff" fillOpacity="0.35" />
      </g>
      <path
        d="M48 110h104c4 0 6 2 4 4H44c-2-2 0-4 4-4Z"
        fill="#a8b4c4"
      />
    </motion.svg>
  );
}

/** Dashboard / módulos — software a medida */
export function VisualSoftware({ className = "" }: VisualProps) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 200 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sv-sw-card" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#e8f1ff" />
        </linearGradient>
        <filter id="sv-sw-shadow" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodOpacity="0.12" />
        </filter>
      </defs>
      <ellipse cx="100" cy="128" rx="68" ry="7" fill="#0a1220" fillOpacity="0.07" />
      <motion.g
        filter="url(#sv-sw-shadow)"
        animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
        transition={{ ...floatTransition, duration: 3.1 }}
      >
        <rect x="24" y="28" width="70" height="78" rx="10" fill="url(#sv-sw-card)" stroke="#e4e8ef" />
        <rect x="34" y="40" width="36" height="6" rx="2" fill="#0a66ff" fillOpacity="0.85" />
        <rect x="34" y="54" width="50" height="4" rx="1.5" fill="#c5cedd" />
        <rect x="34" y="64" width="42" height="4" rx="1.5" fill="#d8dee8" />
        <rect x="34" y="80" width="22" height="14" rx="3" fill="#e8f1ff" />
        <rect x="60" y="80" width="22" height="14" rx="3" fill="#0a66ff" fillOpacity="0.22" />
      </motion.g>
      <motion.g
        filter="url(#sv-sw-shadow)"
        animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
        transition={{ ...floatTransition, duration: 3.8, delay: 0.25 }}
      >
        <rect x="106" y="20" width="70" height="50" rx="10" fill="url(#sv-sw-card)" stroke="#e4e8ef" />
        <circle cx="124" cy="42" r="10" fill="#0a66ff" fillOpacity="0.15" stroke="#0a66ff" strokeWidth="1.5" />
        <rect x="140" y="36" width="26" height="4" rx="1.5" fill="#c5cedd" />
        <rect x="140" y="46" width="20" height="4" rx="1.5" fill="#d8dee8" />
      </motion.g>
      <motion.g
        filter="url(#sv-sw-shadow)"
        animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
        transition={{ ...floatTransition, duration: 3.4, delay: 0.45 }}
      >
        <rect x="106" y="80" width="70" height="36" rx="10" fill="url(#sv-sw-card)" stroke="#e4e8ef" />
        <rect x="118" y="92" width="46" height="5" rx="2" fill="#0a66ff" fillOpacity="0.55" />
        <rect x="118" y="102" width="32" height="4" rx="1.5" fill="#d8dee8" />
      </motion.g>
      <path
        d="M94 70h12M141 70v10"
        stroke="#93c5fd"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
    </svg>
  );
}

/** Phone 3D — apps móviles */
export function VisualMobile({ className = "" }: VisualProps) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 200 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sv-ph-body" x1="70" y1="8" x2="130" y2="132">
          <stop stopColor="#1c2433" />
          <stop offset="1" stopColor="#0b1220" />
        </linearGradient>
        <linearGradient id="sv-ph-screen" x1="78" y1="22" x2="122" y2="118">
          <stop stopColor="#0a1628" />
          <stop offset="1" stopColor="#123056" />
        </linearGradient>
        <filter id="sv-ph-shadow" x="-20%" y="-10%" width="140%" height="130%">
          <feDropShadow dx="4" dy="10" stdDeviation="8" floodOpacity="0.22" />
        </filter>
      </defs>
      <motion.ellipse
        cx="100"
        cy="130"
        rx="40"
        ry="6"
        fill="#0a1220"
        fillOpacity="0.1"
        animate={reduceMotion ? undefined : { rx: [40, 34, 40], opacity: [0.1, 0.06, 0.1] }}
        transition={{ ...floatTransition, duration: 3.2 }}
      />
      <motion.g
        filter="url(#sv-ph-shadow)"
        style={{ originX: "100px", originY: "70px" }}
        animate={
          reduceMotion
            ? undefined
            : { rotate: [-8, -4, -8], y: [0, -5, 0] }
        }
        transition={{ ...floatTransition, duration: 3.5 }}
      >
        <rect x="72" y="10" width="56" height="112" rx="12" fill="url(#sv-ph-body)" />
        <rect x="76" y="18" width="48" height="90" rx="6" fill="url(#sv-ph-screen)" />
        <rect x="90" y="14" width="20" height="3" rx="1.5" fill="white" fillOpacity="0.2" />
        <motion.rect
          x="84"
          y="30"
          width="28"
          height="5"
          rx="2"
          fill="#0a66ff"
          animate={reduceMotion ? undefined : { opacity: [0.75, 1, 0.75] }}
          transition={{ ...floatTransition, duration: 2.2 }}
        />
        <rect x="84" y="42" width="32" height="3" rx="1" fill="white" fillOpacity="0.2" />
        <rect x="84" y="50" width="24" height="3" rx="1" fill="white" fillOpacity="0.12" />
        <rect x="84" y="64" width="14" height="18" rx="3" fill="white" fillOpacity="0.1" />
        <rect x="102" y="64" width="14" height="18" rx="3" fill="#0a66ff" fillOpacity="0.4" />
        <rect x="92" y="112" width="16" height="3" rx="1.5" fill="white" fillOpacity="0.25" />
      </motion.g>
    </svg>
  );
}

/** Nodos / flujos — automatización e IA */
export function VisualAi({ className = "" }: VisualProps) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 200 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sv-ai-node" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#e8f1ff" />
        </linearGradient>
        <filter id="sv-ai-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="5" floodOpacity="0.12" />
        </filter>
      </defs>
      <ellipse cx="100" cy="128" rx="60" ry="7" fill="#0a1220" fillOpacity="0.07" />
      <motion.path
        d="M52 48h36M88 48c20 0 20 40 40 40h20M88 48c20 0 20-20 40-20h20"
        stroke="#93c5fd"
        strokeWidth="2"
        strokeLinecap="round"
        animate={reduceMotion ? undefined : { opacity: [0.45, 1, 0.45] }}
        transition={{ ...floatTransition, duration: 2.8 }}
      />
      <motion.g
        filter="url(#sv-ai-shadow)"
        animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
        transition={{ ...floatTransition, duration: 3.2 }}
      >
        <rect x="28" y="32" width="48" height="32" rx="10" fill="url(#sv-ai-node)" stroke="#e4e8ef" />
        <circle cx="42" cy="48" r="6" fill="#0a66ff" fillOpacity="0.2" />
        <motion.circle
          cx="42"
          cy="48"
          r="3"
          fill="#0a66ff"
          animate={reduceMotion ? undefined : { scale: [1, 1.25, 1] }}
          transition={{ ...floatTransition, duration: 2.4 }}
        />
        <rect x="52" y="44" width="16" height="3" rx="1" fill="#c5cedd" />
        <rect x="52" y="51" width="12" height="3" rx="1" fill="#d8dee8" />
      </motion.g>
      <motion.g
        filter="url(#sv-ai-shadow)"
        animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
        transition={{ ...floatTransition, duration: 3.6, delay: 0.2 }}
      >
        <rect x="128" y="18" width="48" height="28" rx="10" fill="url(#sv-ai-node)" stroke="#e4e8ef" />
        <rect x="140" y="28" width="24" height="8" rx="3" fill="#0a66ff" fillOpacity="0.7" />
      </motion.g>
      <motion.g
        filter="url(#sv-ai-shadow)"
        animate={reduceMotion ? undefined : { y: [0, -5, 0], rotate: [0, 1.5, 0] }}
        transition={{ ...floatTransition, duration: 3.4, delay: 0.35 }}
        style={{ originX: "152px", originY: "90px" }}
      >
        <rect x="128" y="72" width="48" height="36" rx="10" fill="url(#sv-ai-node)" stroke="#e4e8ef" />
        <circle cx="144" cy="90" r="8" fill="#93c5fd" fillOpacity="0.4" stroke="#0a66ff" strokeWidth="1.2" />
        <path
          d="M144 86v8M140 90h8"
          stroke="#0a66ff"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <rect x="156" y="86" width="12" height="3" rx="1" fill="#c5cedd" />
        <rect x="156" y="93" width="8" height="3" rx="1" fill="#d8dee8" />
      </motion.g>
    </svg>
  );
}

const visuals = {
  globe: VisualWeb,
  layers: VisualSoftware,
  smartphone: VisualMobile,
  bot: VisualAi,
} as const;

export function ServiceVisual({
  icon,
  className = "",
}: {
  icon: Service["icon"];
  className?: string;
}) {
  const Comp = visuals[icon];
  return <Comp className={`h-auto w-full max-w-[220px] ${className}`} />;
}
