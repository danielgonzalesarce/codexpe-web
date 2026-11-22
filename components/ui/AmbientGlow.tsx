type AmbientGlowProps = {
  tone?: "blue" | "mist";
};

export function AmbientGlow({ tone = "blue" }: AmbientGlowProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className={`ambient-orb ambient-orb-a ${tone === "mist" ? "ambient-orb-mist" : ""}`}
      />
      <div
        className={`ambient-orb ambient-orb-b ${tone === "mist" ? "ambient-orb-mist" : ""}`}
      />
      <div className="ambient-grid" />
    </div>
  );
}
