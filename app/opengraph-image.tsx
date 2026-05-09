import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Krystof Oliva — Full-Stack Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #09090b 0%, #18181b 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 600, letterSpacing: "-0.02em" }}>Krystof Oliva</div>
        <div style={{ fontSize: 36, color: "#a1a1aa", marginTop: 16 }}>
          Full-Stack Software Engineer · Prague
        </div>
        <div style={{ fontSize: 24, color: "#3b82f6", marginTop: 80, fontFamily: "monospace" }}>
          krystofoliva.com
        </div>
      </div>
    ),
    size,
  );
}
