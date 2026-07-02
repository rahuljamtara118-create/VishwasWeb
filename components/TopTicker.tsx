"use client";
import { usePalette } from "@/lib/palette";
import { TICKER } from "@/lib/content";
import { useLiveTicker } from "@/lib/use-live-ticker";

export default function TopTicker() {
  const p = usePalette();
  const ticker = useLiveTicker(TICKER);
  const loop = [...ticker, ...ticker];
  return (
    <div style={{ background: p.tickerBg, borderBottom: `1px solid ${p.hair}`, overflow: "hidden", whiteSpace: "nowrap", height: 38, display: "flex", alignItems: "center" }}>
      <div style={{ display: "inline-flex", gap: 38, paddingLeft: 38, animation: "ticker 38s linear infinite", willChange: "transform" }} aria-hidden="true">
        {loop.map((t, i) => (
          <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 9, fontSize: 13, fontWeight: 600, letterSpacing: ".2px" }}>
            <span style={{ color: p.inkSoft }}>{t.sym}</span>
            <span style={{ color: p.ink }}>{t.price}</span>
            <span className={t.up ? "a11y-up" : "a11y-down"} style={{ color: t.up ? p.pos : p.neg, fontWeight: 600 }}>{(t.up ? "▲ " : "▼ ") + t.chg}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
