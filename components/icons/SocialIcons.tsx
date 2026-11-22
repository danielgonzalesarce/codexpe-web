"use client";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import type { SocialNetworkId } from "@/data/site";
import { useId, type ReactNode } from "react";

type IconProps = {
  className?: string;
  size?: number;
  tone?: "light" | "dark";
};

function Svg({
  size = 20,
  className = "",
  children,
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const glyph =
  "M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm5.38-2.63a1.13 1.13 0 1 1 0 2.25 1.13 1.13 0 0 1 0-2.25Z";

const tiktokGlyph =
  "M14.5 3c.4 2.6 1.9 4.4 4.5 4.7v2.6c-1.5 0-2.9-.5-4.1-1.3v6.4c0 3.4-2.6 5.9-6.1 5.9S2.7 18.8 2.7 15.4c0-3.3 2.6-5.9 6-5.9.4 0 .8 0 1.2.1v2.8c-.4-.2-.8-.3-1.2-.3-1.8 0-3.2 1.4-3.2 3.3s1.4 3.3 3.3 3.3 3.2-1.4 3.2-3.3V3h2.5Z";

export function InstagramIcon({ size = 20, className = "" }: IconProps) {
  const rawId = useId();
  const gradientId = `ig-${rawId.replace(/:/g, "")}`;

  return (
    <Svg size={size} className={className}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#F58529" />
          <stop offset="45%" stopColor="#DD2A7B" />
          <stop offset="75%" stopColor="#8134AF" />
          <stop offset="100%" stopColor="#515BD4" />
        </linearGradient>
      </defs>
      <path fill={`url(#${gradientId})`} d={glyph} />
    </Svg>
  );
}

export function TikTokIcon({
  size = 20,
  className = "",
  tone = "light",
}: IconProps) {
  const main = tone === "dark" ? "#FFFFFF" : "#111111";

  return (
    <Svg size={size} className={className}>
      <path fill="#25F4EE" d={tiktokGlyph} transform="translate(1.15 .45)" />
      <path fill="#FE2C55" d={tiktokGlyph} transform="translate(-1.15 -.45)" />
      <path fill={main} d={tiktokGlyph} />
    </Svg>
  );
}

export function FacebookIcon({ size = 20, className = "" }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path
        fill="#1877F2"
        d="M14.5 8.5V6.8c0-.7.5-1.3 1.2-1.3H17V3h-2.1C12.3 3 10.5 4.8 10.5 7.1v1.4H8.5V11h2v10h3v-10h2.4l.6-2.5h-3Z"
      />
    </Svg>
  );
}

export function LinkedInIcon({ size = 20, className = "" }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path
        fill="#0A66C2"
        d="M6.5 9H3.7v11.3H6.5V9ZM5.1 3.5A1.7 1.7 0 1 0 5.1 7a1.7 1.7 0 0 0 0-3.5ZM20.3 13.2c0-3.4-1.8-5-4.2-5-1.9 0-2.8 1-3.3 1.8V9H10v11.3h2.8v-6.3c0-.3 0-.7.1-1 .3-.7.9-1.5 2-1.5 1.4 0 2 1.1 2 2.6v6.2h2.8v-7.1Z"
      />
    </Svg>
  );
}

function BrandWhatsAppIcon({ size = 20, className = "" }: IconProps) {
  return (
    <WhatsAppIcon size={size} className={`text-[#25D366] ${className}`} />
  );
}

const iconMap = {
  whatsapp: BrandWhatsAppIcon,
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
  facebook: FacebookIcon,
  linkedin: LinkedInIcon,
} as const;

export function SocialIcon({
  id,
  size = 18,
  className = "",
  tone = "light",
}: IconProps & { id: SocialNetworkId }) {
  const Icon = iconMap[id];
  return <Icon size={size} className={className} tone={tone} />;
}
