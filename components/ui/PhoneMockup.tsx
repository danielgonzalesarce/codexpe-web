import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import Image from "next/image";

type PhoneMockupProps = {
  image?: string;
  label?: string;
  alt?: string;
  className?: string;
};

function AbstractMobileUi() {
  return (
    <div className="space-y-3 bg-bg-alt p-4" aria-hidden="true">
      <div className="mx-auto h-2 w-16 rounded-full bg-border" />
      <div className="h-24 rounded-xl bg-border/70" />
      <div className="space-y-2">
        <div className="h-2.5 w-3/4 rounded bg-border" />
        <div className="h-2.5 w-1/2 rounded bg-border/70" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="h-16 rounded-lg bg-border/60" />
        <div className="h-16 rounded-lg bg-border/50" />
      </div>
      <div className="h-8 rounded-lg bg-border/80" />
    </div>
  );
}

export function PhoneMockup({
  image,
  label = "App",
  alt,
  className = "",
}: PhoneMockupProps) {
  return (
    <div
      className={`mx-auto w-[148px] overflow-hidden rounded-[28px] border-[3px] border-[#1a2233] bg-white shadow-card md:w-[168px] ${className}`}
    >
      <div className="relative bg-[#1a2233] px-6 py-2">
        <div className="mx-auto h-1.5 w-16 rounded-full bg-white/20" aria-hidden="true" />
      </div>
      <div className="min-h-[260px] bg-white">
        {image ? (
          <Image
            src={image}
            alt={alt ?? label}
            width={400}
            height={800}
            className="h-auto w-full object-cover"
          />
        ) : label ? (
          <ImagePlaceholder
            label={label}
            aspect="portrait"
            className="rounded-none"
          />
        ) : (
          <AbstractMobileUi />
        )}
      </div>
      <div className="bg-[#1a2233] py-2" aria-hidden="true">
        <div className="mx-auto h-1 w-10 rounded-full bg-white/25" />
      </div>
    </div>
  );
}
