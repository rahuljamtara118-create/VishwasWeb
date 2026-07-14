"use client";
import { FileText, Download } from "lucide-react";
import { usePalette } from "@/lib/palette";
import { cardHover } from "@/components/ui";
import PageHero from "@/components/inner/PageHero";
import { DOWNLOAD_CATEGORIES } from "@/lib/downloads";

export default function DownloadsPage() {
  const p = usePalette();
  return (
    <>
      <PageHero
        breadcrumb="Home › Downloads"
        title="Downloads & important documents"
        subtitle="Account forms, demat & DP forms, margin files and trading software — all in one place."
        size={42}
      />
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "64px clamp(16px, 4vw, 32px) 90px" }}>
        {DOWNLOAD_CATEGORIES.map((cat) => (
          <div key={cat.title} style={{ marginBottom: 48 }}>
            <h2 className="sg" style={{ fontSize: 22, fontWeight: 700, color: p.ink, letterSpacing: "-.4px", marginBottom: 20 }}>{cat.title}</h2>
            <div className="vf-3col" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
              {cat.files.map((f) => (
                <a key={f.url} href={f.url} target="_blank" rel="noopener noreferrer" download {...cardHover(p)}
                  style={{ display: "flex", alignItems: "center", gap: 16, background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 16, padding: "20px 22px", textDecoration: "none", transition: "transform .2s,box-shadow .2s" }}>
                  <div style={{ width: 50, height: 50, borderRadius: 13, background: p.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <FileText size={23} color={p.accent} strokeWidth={1.8} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                      <span className="sg" style={{ fontSize: 16, fontWeight: 700, color: p.ink }}>{f.label}</span>
                      <span style={{ fontSize: 10, fontWeight: 700, color: p.accent2dark, background: "rgba(250,184,4,.16)", padding: "2px 7px", borderRadius: 6, letterSpacing: ".3px" }}>{f.ext}</span>
                    </div>
                    <div style={{ fontSize: 13, color: p.inkSoft, lineHeight: 1.45 }}>{f.desc}</div>
                  </div>
                  <div style={{ width: 38, height: 38, borderRadius: "50%", background: p.bandBg, color: p.accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Download size={17} strokeWidth={2} />
                  </div>
                </a>
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
