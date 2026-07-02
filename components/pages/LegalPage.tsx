"use client";
import { usePalette } from "@/lib/palette";
import PageHero from "@/components/inner/PageHero";

export type LegalSection = { h: string; body: React.ReactNode };

export default function LegalPage({
  breadcrumb, title, updated, intro, sections,
}: { breadcrumb: string; title: string; updated: string; intro: string; sections: LegalSection[] }) {
  const p = usePalette();
  return (
    <>
      <PageHero breadcrumb={breadcrumb} title={title} subtitle={`Last updated: ${updated}`} />
      <section style={{ maxWidth: 820, margin: "0 auto", padding: "54px 32px 80px" }}>
        <p style={{ fontSize: 16, lineHeight: 1.7, color: p.inkSoft, marginBottom: 34 }}>{intro}</p>
        {sections.map((s, i) => (
          <div key={s.h} style={{ marginBottom: 30 }}>
            <h2 className="sg" style={{ fontSize: 20, fontWeight: 700, color: p.ink, marginBottom: 10 }}>{`${i + 1}. ${s.h}`}</h2>
            <div style={{ fontSize: 15, lineHeight: 1.75, color: p.inkSoft }}>{s.body}</div>
          </div>
        ))}
      </section>
    </>
  );
}
