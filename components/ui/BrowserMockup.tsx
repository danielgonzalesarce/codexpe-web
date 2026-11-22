import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import Image from "next/image";
import type { ReactNode } from "react";

type BrowserMockupProps = {
  image?: string;
  label?: string;
  alt?: string;
  className?: string;
  children?: ReactNode;
};

function AbstractUi() {
  return (
    <div className="space-y-3 bg-bg-alt p-4 md:p-5" aria-hidden="true">
      <div className="h-3 w-1/3 rounded bg-border" />
      <div className="grid gap-3 md:grid-cols-3">
        <div className="h-20 rounded-lg bg-border/80 md:col-span-2" />
        <div className="h-20 rounded-lg bg-border/60" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="h-14 rounded-lg bg-border/70" />
        <div className="h-14 rounded-lg bg-border/50" />
      </div>
      <div className="h-3 w-2/3 rounded bg-border/80" />
      <div className="h-3 w-1/2 rounded bg-border/60" />
    </div>
  );
}

export function BrowserMockup({
  image,
  label = "Proyecto",
  alt,
  className = "",
  children,
}: BrowserMockupProps) {
  return (
    <div
      className={`overflow-hidden rounded-[var(--radius)] border border-border bg-surface shadow-card ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-border bg-bg-alt px-3 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" aria-hidden="true" />
        <span className="ml-2 h-5 flex-1 rounded-md bg-border/70" aria-hidden="true" />
      </div>
      <div className="relative min-h-[160px] bg-white">
        {children ? (
          children
        ) : image ? (
          <Image
            src={image}
            alt={alt ?? label}
            width={1200}
            height={750}
            className="h-auto w-full object-cover"
          />
        ) : label ? (
          <ImagePlaceholder label={label} aspect="wide" className="rounded-none" />
        ) : (
          <AbstractUi />
        )}
      </div>
    </div>
  );
}
