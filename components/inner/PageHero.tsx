/** Oxford-blue gradient hero band used by About, Tax, Contact (fixed colors across themes). */
export default function PageHero({
  breadcrumb, title, subtitle, center, size = 46,
}: { breadcrumb?: string; title: React.ReactNode; subtitle?: string; center?: boolean; size?: number }) {
  return (
    <section style={{ background: "linear-gradient(135deg,#00258E,#001D47)", padding: "60px 0 54px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -60, right: -40, width: 340, height: 340, background: "radial-gradient(circle,rgba(250,184,4,.18),transparent 65%)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 clamp(16px, 4vw, 32px)", position: "relative", textAlign: center ? "center" : "left" }}>
        {breadcrumb && <div style={{ fontSize: 13, color: "rgba(255,255,255,.6)", fontWeight: 500, marginBottom: 14 }}>{breadcrumb}</div>}
        <h1 className="sg" style={{ fontSize: `clamp(28px, 7vw, ${size}px)`, fontWeight: 700, color: "#fff", letterSpacing: "-1.4px", lineHeight: 1.05, maxWidth: center ? undefined : 700, margin: center ? "0 auto" : undefined }}>{title}</h1>
        {subtitle && <p style={{ fontSize: 16, color: "rgba(255,255,255,.7)", marginTop: 12, maxWidth: center ? 620 : undefined, marginLeft: center ? "auto" : undefined, marginRight: center ? "auto" : undefined }}>{subtitle}</p>}
      </div>
    </section>
  );
}
