"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { usePalette } from "@/lib/palette";
import { NAV, ONBOARDING_URL, LOGIN_PORTALS, LOGIN_LEGACY } from "@/lib/content";
import { RESOURCES, resourcesByCategory, resourceIsExternal } from "@/lib/resources";
import ThemeToggle from "./ThemeToggle";
import ResourceItem from "./ResourceItem";

export default function Header() {
  const p = usePalette();
  const pathname = usePathname();
  const [resOpen, setResOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const resRef = useRef<HTMLDivElement>(null);
  const loginRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (resRef.current && !resRef.current.contains(e.target as Node)) setResOpen(false);
      if (loginRef.current && !loginRef.current.contains(e.target as Node)) setLoginOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setResOpen(false); setLoginOpen(false); setMobileOpen(false); } };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, []);

  // close the mobile menu whenever the route changes
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header style={{ position: "sticky", top: 0, zIndex: 60, background: p.headerBg, backdropFilter: "blur(14px)", borderBottom: `1px solid ${p.hair}`, transition: "background .4s", viewTransitionName: "vf-header" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "14px clamp(16px, 4vw, 32px)", display: "flex", alignItems: "center", gap: 24 }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 11, textDecoration: "none", flexShrink: 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/vishwas-symbol.png" alt="Vishwas Fincap" width={38} height={38} style={{ objectFit: "contain" }} />
          <span style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <span className="sg" style={{ fontSize: 20, fontWeight: 700, color: p.ink, letterSpacing: "-.5px" }}>Vishwas</span>
            <span className="a11y-gold-lt" style={{ fontSize: 10, fontWeight: 600, letterSpacing: "3px", color: p.accent2 }}>FINCAP</span>
          </span>
        </Link>

        {/* desktop nav */}
        <nav style={{ display: "flex", gap: 2, marginLeft: 4, alignItems: "center" }} className="vf-nav">
          {NAV.map((n) => {
            const active = isActive(n.href);
            return (
              <Link key={n.label} href={n.href}
                style={{ textDecoration: "none", color: active ? p.accent : p.inkSoft, background: active ? p.accentSoft : "transparent", fontSize: 14.5, fontWeight: active ? 600 : 500, padding: "8px 12px", borderRadius: 9, transition: ".18s", whiteSpace: "nowrap" }}
                onMouseOver={(e) => { if (!active) e.currentTarget.style.color = p.ink; }}
                onMouseOut={(e) => { if (!active) e.currentTarget.style.color = p.inkSoft; }}>
                {n.label}
              </Link>
            );
          })}

          <div ref={resRef} style={{ position: "relative" }}>
            <button onClick={() => setResOpen((v) => !v)} aria-expanded={resOpen} aria-haspopup="true"
              style={{ display: "inline-flex", alignItems: "center", gap: 5, border: "none", background: resOpen ? p.accentSoft : "transparent", color: resOpen ? p.accent : p.inkSoft, fontFamily: "inherit", fontSize: 14.5, fontWeight: 500, padding: "8px 12px", borderRadius: 9, cursor: "pointer", transition: ".18s" }}>
              Resources <ChevronDown size={15} style={{ transform: resOpen ? "rotate(180deg)" : "none", transition: "transform .2s" }} />
            </button>
            {resOpen && (
              <div role="menu" style={{ position: "absolute", top: "calc(100% + 8px)", left: 0, minWidth: 230, background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 14, boxShadow: `0 24px 60px ${p.cardShadow}`, padding: 8, maxHeight: "72vh", overflowY: "auto", zIndex: 70 }}>
                {resourcesByCategory().map((g) => (
                  <div key={g.category} style={{ marginBottom: 4 }}>
                    <div style={{ padding: "8px 12px 4px", fontSize: 10.5, fontWeight: 700, letterSpacing: ".6px", textTransform: "uppercase", color: p.inkSoft }}>{g.category}</div>
                    {g.items.map((r) => (
                      <ResourceItem key={r.id} resource={r} onNavigate={() => setResOpen(false)} hover
                        style={{ display: "block", width: "100%", textAlign: "left", textDecoration: "none", color: p.ink, fontFamily: "inherit", fontSize: 14, fontWeight: 500, padding: "8px 12px", borderRadius: 9, cursor: "pointer" }} />
                    ))}
                  </div>
                ))}
                <div style={{ borderTop: `1px solid ${p.hair}`, margin: "4px 4px 0", padding: "9px 8px 4px", fontSize: 11.5, color: p.inkSoft, lineHeight: 1.4 }}>
                  {resourceIsExternal() ? "Each opens your secure client portal." : "All inside your Vishwas account."}
                </div>
              </div>
            )}
          </div>
        </nav>

        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 14 }}>
          <ThemeToggle />
          <div ref={loginRef} className="vf-desktop-only" style={{ position: "relative" }}>
            <button onClick={() => setLoginOpen((v) => !v)} aria-expanded={loginOpen} aria-haspopup="true"
              style={{ display: "inline-flex", alignItems: "center", gap: 5, border: "none", background: "transparent", color: p.ink, fontFamily: "inherit", fontSize: 14.5, fontWeight: 600, padding: "9px 4px", cursor: "pointer" }}>
              Login <ChevronDown size={15} style={{ transform: loginOpen ? "rotate(180deg)" : "none", transition: "transform .2s" }} />
            </button>
            {loginOpen && (
              <div role="menu" style={{ position: "absolute", top: "calc(100% + 8px)", right: 0, minWidth: 250, background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 14, boxShadow: `0 24px 60px ${p.cardShadow}`, padding: 8, zIndex: 70 }}>
                {LOGIN_PORTALS.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" role="menuitem" onClick={() => setLoginOpen(false)}
                    onMouseOver={(e) => (e.currentTarget.style.background = p.accentSoft)} onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
                    style={{ display: "block", textDecoration: "none", padding: "9px 12px", borderRadius: 9, transition: "background .15s" }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: p.ink }}>{l.label}</div>
                    <div style={{ fontSize: 12, color: p.inkSoft, marginTop: 1 }}>{l.desc}</div>
                  </a>
                ))}
                <a href={LOGIN_LEGACY.href} target="_blank" rel="noopener noreferrer" role="menuitem" onClick={() => setLoginOpen(false)}
                  style={{ display: "block", textDecoration: "none", borderTop: `1px solid ${p.hair}`, margin: "6px 4px 0", padding: "9px 8px 4px", fontSize: 12, color: p.inkSoft }}>
                  {LOGIN_LEGACY.label} →
                </a>
              </div>
            )}
          </div>
          <a href={ONBOARDING_URL} target="_blank" rel="noopener noreferrer" className="vf-desktop-only"
            style={{ background: p.accent, color: "#fff", textDecoration: "none", borderRadius: 11, padding: "11px 20px", fontSize: 14.5, fontWeight: 600, cursor: "pointer", boxShadow: `0 4px 14px ${p.accentGlow}`, transition: "transform .15s", whiteSpace: "nowrap" }}
            onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
            onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}>
            Open free account
          </a>

          {/* mobile hamburger */}
          <button className="vf-burger" aria-label="Menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen((v) => !v)}
            style={{ display: "none", width: 40, height: 40, borderRadius: 11, border: `1px solid ${p.hair}`, background: "transparent", color: p.ink, cursor: "pointer", alignItems: "center", justifyContent: "center" }}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* mobile menu panel */}
      {mobileOpen && (
        <div className="vf-mobile-menu" style={{ borderTop: `1px solid ${p.hair}`, background: p.bg, padding: "10px 20px 22px", maxHeight: "calc(100vh - 70px)", overflowY: "auto" }}>
          {NAV.map((n) => (
            <Link key={n.label} href={n.href} onClick={() => setMobileOpen(false)}
              style={{ display: "block", textDecoration: "none", color: isActive(n.href) ? p.accent : p.ink, fontSize: 16, fontWeight: 600, padding: "13px 6px", borderBottom: `1px solid ${p.hair}` }}>
              {n.label}
            </Link>
          ))}
          <div style={{ padding: "14px 6px 8px", fontSize: 12, fontWeight: 700, letterSpacing: ".5px", textTransform: "uppercase", color: p.inkSoft }}>Resources</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}>
            {RESOURCES.map((r) => (
              <ResourceItem key={r.id} resource={r} onNavigate={() => setMobileOpen(false)}
                style={{ fontSize: 13.5, color: p.inkSoft, padding: "7px 6px", textDecoration: "none" }} />
            ))}
          </div>
          <div style={{ fontSize: 11.5, color: p.inkSoft, padding: "6px 6px 14px" }}>{resourceIsExternal() ? "Each opens your secure client portal." : "All inside your Vishwas account."}</div>
          <div style={{ padding: "14px 6px 8px", fontSize: 12, fontWeight: 700, letterSpacing: ".5px", textTransform: "uppercase", color: p.inkSoft }}>Login</div>
          <div style={{ display: "grid", gap: 8, marginBottom: 12 }}>
            {LOGIN_PORTALS.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" onClick={() => setMobileOpen(false)}
                style={{ textDecoration: "none", border: `1.5px solid ${p.hairStrong}`, borderRadius: 11, padding: "11px 14px" }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: p.ink }}>{l.label}</div>
                <div style={{ fontSize: 12.5, color: p.inkSoft }}>{l.desc}</div>
              </a>
            ))}
            <a href={LOGIN_LEGACY.href} target="_blank" rel="noopener noreferrer" onClick={() => setMobileOpen(false)}
              style={{ textDecoration: "none", fontSize: 12.5, color: p.inkSoft, padding: "2px 6px" }}>{LOGIN_LEGACY.label} →</a>
          </div>
          <a href={ONBOARDING_URL} target="_blank" rel="noopener noreferrer" onClick={() => setMobileOpen(false)} style={{ display: "block", textAlign: "center", textDecoration: "none", background: p.accent, color: "#fff", borderRadius: 11, padding: "13px", fontSize: 15, fontWeight: 600, cursor: "pointer" }}>Open free account</a>
        </div>
      )}
    </header>
  );
}
