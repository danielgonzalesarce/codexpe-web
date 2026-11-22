import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import Image from "next/image";

type LaptopMockupProps = {
  image?: string;
  label?: string;
  alt?: string;
  className?: string;
};

export function LaptopMockup({
  image,
  label = "Proyecto",
  alt,
  className = "",
}: LaptopMockupProps) {
  return (
    <div className={`mx-auto w-full max-w-xl ${className}`}>
      <div className="overflow-hidden rounded-t-[14px] border border-border bg-dark px-2 pt-2">
        <div className="overflow-hidden rounded-t-[10px] bg-white">
          {image ? (
            <Image
              src={image}
              alt={alt ?? label}
              width={1200}
              height={750}
              className="h-auto w-full object-cover"
            />
          ) : (
            <ImagePlaceholder label={label} aspect="wide" className="rounded-none" />
          )}
        </div>
      </div>
      <div className="h-3 rounded-b-[16px] bg-[#1a2233]" aria-hidden="true" />
      <div className="mx-auto h-2 w-1/3 rounded-b-md bg-[#121926]" aria-hidden="true" />
    </div>
  );
}
