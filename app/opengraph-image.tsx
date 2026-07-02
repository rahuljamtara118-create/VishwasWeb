import { ImageResponse } from "next/og";

export const alt = "Vishwas Fincap — The trust of a local broker. The tools of a modern one.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Branded social share card (WhatsApp / LinkedIn / Facebook / Twitter).
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg,#00258E,#001D47)",
          color: "#fff",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: -120, right: -80, width: 520, height: 520, borderRadius: "50%", background: "rgba(250,184,4,0.18)", display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 36 }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: "#FAB804", display: "flex", alignItems: "center", justifyContent: "center", color: "#001D47", fontSize: 40, fontWeight: 800 }}>V</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
            <span style={{ fontSize: 40, fontWeight: 800 }}>Vishwas</span>
            <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: 6, color: "#FAB804" }}>FINCAP</span>
          </div>
        </div>
        <div style={{ fontSize: 62, fontWeight: 800, lineHeight: 1.1, maxWidth: 900, letterSpacing: -1 }}>
          The trust of a local broker. The tools of a modern one.
        </div>
        <div style={{ fontSize: 28, color: "rgba(255,255,255,0.75)", marginTop: 30 }}>
          Investing · Insurance · Taxes — one dedicated advisor. SEBI-registered since 1996.
        </div>
      </div>
    ),
    { ...size }
  );
}
