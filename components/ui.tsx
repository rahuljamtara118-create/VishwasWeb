"use client";
import { CSSProperties, ReactNode } from "react";
import { Check } from "lucide-react";
import { usePalette } from "@/lib/palette";

/** Signature tick (✓) eyebrow label before every section heading. */
export function Eyebrow({ label }: { label: string }) {
  const p = usePalette();
  return (
    <span
      style={{
        display: "inline-flex", alignItems: "center", gap: 7,
        fontSize: 13, fontWeight: 700, letterSpacing: "1.5px",
        color: p.accent, textTransform: "uppercase",
      }}
    >
      <Check size={15} strokeWidth={3} /> {label}
    </span>
  );
}

const lift = (e: React.MouseEvent<HTMLElement>) => (e.currentTarget.style.transform = "translateY(-2px)");
const drop = (e: React.MouseEvent<HTMLElement>) => (e.currentTarget.style.transform = "translateY(0)");

export function PrimaryBtn({
  children, onClick, href, full, style,
}: { children: ReactNode; onClick?: () => void; href?: string; full?: boolean; style?: CSSProperties }) {
  const p = usePalette();
  const css: CSSProperties = {
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
    background: p.accent, color: "#fff", border: "none", borderRadius: 13,
    padding: "15px 26px", fontSize: 15.5, fontWeight: 600, cursor: "pointer", textDecoration: "none",
    boxShadow: `0 6px 20px ${p.accentGlow}`, transition: "transform .15s",
    width: full ? "100%" : undefined, ...style,
  };
  // When href is set, render an external link (e.g. the onboarding flow).
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="vf-cta" onMouseOver={lift} onMouseOut={drop} style={css}>
        {children}
      </a>
    );
  }
  return (
    <button onClick={onClick} className="vf-cta" onMouseOver={lift} onMouseOut={drop} style={css}>
      {children}
    </button>
  );
}

export function GhostBtn({
  children, onClick, style,
}: { children: ReactNode; onClick?: () => void; style?: CSSProperties }) {
  const p = usePalette();
  return (
    <button
      onClick={onClick}
      onMouseOver={(e) => { e.currentTarget.style.borderColor = p.accent; e.currentTarget.style.color = p.accent; }}
      onMouseOut={(e) => { e.currentTarget.style.borderColor = p.hairStrong; e.currentTarget.style.color = p.ink; }}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 9,
        background: "transparent", color: p.ink, borderWidth: 1.5, borderStyle: "solid", borderColor: p.hairStrong,
        borderRadius: 13, padding: "15px 24px", fontSize: 15.5, fontWeight: 600,
        cursor: "pointer", transition: ".2s", ...style,
      }}
    >
      {children}
    </button>
  );
}

/** Card hover handlers (lift + deepen shadow) used by service/usp/testimonial cards. */
export function cardHover(p: ReturnType<typeof usePalette>) {
  return {
    onMouseOver: (e: React.MouseEvent<HTMLElement>) => {
      e.currentTarget.style.transform = "translateY(-4px)";
      e.currentTarget.style.boxShadow = `0 18px 44px ${p.cardShadow}`;
    },
    onMouseOut: (e: React.MouseEvent<HTMLElement>) => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "none";
    },
  };
}

/** Centered max-1240 content wrapper. */
export function Container({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 clamp(16px, 4vw, 32px)", ...style }}>{children}</div>;
}
