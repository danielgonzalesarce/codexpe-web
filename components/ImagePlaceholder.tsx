type ImagePlaceholderProps = {
  label: string;
  className?: string;
  aspect?: "video" | "square" | "portrait" | "wide";
};

const aspectClass = {
  video: "aspect-video",
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  wide: "aspect-[16/10]",
} as const;

export function ImagePlaceholder({
  label,
  className = "",
  aspect = "video",
}: ImagePlaceholderProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[var(--radius)] bg-primary-soft ${aspectClass[aspect]} ${className}`}
      role="img"
      aria-label={`Imagen pendiente: ${label}`}
    >
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(circle, color-mix(in srgb, var(--primary) 25%, transparent) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <span className="font-display text-center text-sm font-semibold text-primary md:text-base">
          {label}
        </span>
      </div>
    </div>
  );
}
