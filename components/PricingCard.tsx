"use client";
import { Check } from "lucide-react";
import { usePalette } from "@/lib/palette";
import { cardHover, PrimaryBtn } from "@/components/ui";
import CountUp from "@/components/CountUp";

type Props = {
  title: string;
  badge?: string;
  highlighted?: boolean;
  /** Classic-style: a single headline rate. */
  rateValue?: string;
  rateSub?: string;
  tagline?: string;
  /** Advantage-style: a statement + paragraph copy, no numbers. */
  headline?: string;
  body?: string;
  /** Classic-style: included-features checklist. */
  features?: string[];
  ctaLabel: string;
  ctaHref?: string;
  onCtaClick?: () => void;
};

/** Reusable plan card — supports both a rate+checklist layout and a headline+copy (lead-gen) layout. */
export default function PricingCard({
  title, badge, highlighted, rateValue, rateSub, tagline, headline, body, features, ctaLabel, ctaHref, onCtaClick,
}: Props) {
  const p = usePalette();
  return (
    <div
      {...cardHover(p)}
      style={{
        background: p.cardBg, border: `1.5px solid ${highlighted ? p.accent : p.hair}`, borderRadius: 22, padding: 30,
        position: "relative", boxShadow: `0 ${highlighted ? "24px 60px" : "14px 40px"} ${p.cardShadow}`,
        transition: "transform .2s", display: "flex", flexDirection: "column",
      }}
    >
      {badge && (
        <span style={{ position: "absolute", top: 26, right: 28, background: highlighted ? p.accent2 : p.accentSoft, color: highlighted ? "#001D47" : p.accent, fontSize: 10, fontWeight: 800, padding: "4px 11px", borderRadius: 100, letterSpacing: ".5px" }}>
          {badge.toUpperCase()}
        </span>
      )}

      <h3 className="sg" style={{ fontSize: 21, fontWeight: 700, color: p.ink, marginBottom: 6, maxWidth: "82%" }}>{title}</h3>

      {rateValue && (
        <div style={{ margin: "8px 0 4px", display: "flex", alignItems: "baseline", gap: 8 }}>
          <span className="sg" style={{ fontSize: 34, fontWeight: 700, color: p.accent, lineHeight: 1 }}><CountUp value={rateValue} /></span>
          {rateSub && <span style={{ fontSize: 13, color: p.inkSoft, fontWeight: 500 }}>{rateSub}</span>}
        </div>
      )}
      {headline && <p className="sg" style={{ fontSize: 19, fontWeight: 700, color: p.ink, marginTop: 6, lineHeight: 1.25 }}>{headline}</p>}
      {tagline && <p style={{ fontSize: 13.5, color: p.inkSoft, marginTop: rateValue ? 2 : 0, marginBottom: 20, lineHeight: 1.5 }}>{tagline}</p>}
      {body && <p style={{ fontSize: 14.5, color: p.inkSoft, lineHeight: 1.65, marginTop: 12, marginBottom: 22 }}>{body}</p>}

      {features && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 8, flex: 1 }}>
          {features.map((f, i) => (
            <div key={f} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div className="vf-pop" style={{ width: 22, height: 22, borderRadius: 6, background: p.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, ["--d" as string]: `${0.15 + i * 0.09}s` }}>
                <Check size={12} strokeWidth={3} color={p.accent} />
              </div>
              <span style={{ fontSize: 14, color: p.ink, fontWeight: 500 }}>{f}</span>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: features ? 26 : "auto", paddingTop: features ? 0 : 8 }}>
        <PrimaryBtn href={ctaHref} onClick={onCtaClick} full>{ctaLabel}</PrimaryBtn>
      </div>
    </div>
  );
}
