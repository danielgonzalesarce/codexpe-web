import { ImageResponse } from "next/og";

export const alt = "CodexPe — Agencia de software en Lima, Perú";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(145deg, #0a1220 0%, #121a2b 55%, #1a2744 100%)",
          color: "#ffffff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "#0a66ff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            Cp
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>
              CodexPe
            </div>
            <div
              style={{
                fontSize: 16,
                color: "#93a0b4",
                letterSpacing: 3,
                textTransform: "uppercase",
              }}
            >
              Software · Lima
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 58,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: -2,
              maxWidth: 900,
            }}
          >
            Páginas web, apps y software a medida en Lima
          </div>
          <div style={{ fontSize: 24, color: "#93a0b4", maxWidth: 780 }}>
            Sitios web · Sistemas y APIs · Apps Android, iOS y web · IA
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
