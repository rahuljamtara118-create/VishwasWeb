"use client";
import { usePalette } from "@/lib/palette";
import { TICKER } from "@/lib/content";
import { useLiveTicker } from "@/lib/use-live-ticker";

export default function TopTicker() {
  const p = usePalette();
  const ticker = useLiveTicker(TICKER);
  const loop = [...ticker, ...ticker];
  return (
    <div className="vf-ticker" style={{ background: p.tickerBg, borderBottom: `1px solid ${p.hair}`, overflow: "hidden", whiteSpace: "nowrap", height: 38, display: "flex", alignItems: "center", WebkitMaskImage: "linear-gradient(to right, transparent, #000 4%, #000 96%, transparent)", maskImage: "linear-gradient(to right, transparent, #000 4%, #000 96%, transparent)", viewTransitionName: "vf-tickerbar" }}>
      <div className="vf-ticker-track" style={{ display: "inline-flex", gap: 38, paddingLeft: 38, animation: "ticker 38s linear infinite", willChange: "transform" }} aria-hidden="true">
        {loop.map((t, i) => {
          // A near-zero change rounds to "0.00%" — show it as flat (no arrow), not a false ▼.
          const flat = t.chg === "0.00%";
          return (
            <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 9, fontSize: 13, fontWeight: 600, letterSpacing: ".2px" }}>
              <span style={{ color: p.inkSoft }}>{t.sym}</span>
              <span style={{ color: p.ink }}>{t.price}</span>
              <span className={flat ? undefined : t.up ? "a11y-up" : "a11y-down"} style={{ color: flat ? p.inkSoft : t.up ? p.pos : p.neg, fontWeight: 600 }}>{(flat ? "" : t.up ? "▲ " : "▼ ") + t.chg}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
