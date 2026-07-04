"use client";
import { ReactNode, useEffect } from "react";
import { usePalette } from "@/lib/palette";
import TopTicker from "./TopTicker";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import AccessibilityToggle from "./AccessibilityToggle";
import ScrollProgress from "./ScrollProgress";

/**
 * Scroll-choreographed section reveals. Progressive enhancement only:
 * sections are visible by default (SSR / no-JS / crawlers see everything);
 * we hide just the BELOW-fold sections a beat before observing them, then
 * reveal each as it enters the viewport. Skipped entirely under
 * prefers-reduced-motion or the accessibility toggle.
 */
function useSectionReveal() {
  useEffect(() => {
    const reduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("a11y");
    if (reduced || !("IntersectionObserver" in window)) return;

    let io: IntersectionObserver | null = null;
    let tagged: HTMLElement[] = [];

    // Defer until layout is settled AND the tab is actually visible —
    // IntersectionObserver never fires in a hidden tab, which would otherwise
    // leave below-fold sections stuck hidden. Guarantees no blank sections.
    const start = () => {
      // Confirmed live + motion-OK tab: enable the hero entrance here too, so a
      // page that loaded hidden still animates once it's brought to the front.
      document.documentElement.classList.add("vf-anim");
      const sections = Array.from(document.querySelectorAll("main section")) as HTMLElement[];
      // Only hide sections comfortably BELOW the fold; anything near the top
      // stays visible so first paint never flashes.
      tagged = sections.filter((s) => s.getBoundingClientRect().top > window.innerHeight * 0.9);
      if (!tagged.length) return;
      // Card-grid sections cascade their children (.vf-sreveal); everything
      // else fades in as a block (.vf-reveal).
      tagged.forEach((s) => s.classList.add(s.querySelector(".vf-stagger") ? "vf-sreveal" : "vf-reveal"));
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              (e.target as HTMLElement).classList.add("vf-in");
              io!.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0 },
      );
      tagged.forEach((s) => io!.observe(s));
    };

    const kick = () => requestAnimationFrame(() => requestAnimationFrame(start));
    if (document.visibilityState === "visible") {
      kick();
    } else {
      const onVis = () => {
        if (document.visibilityState === "visible") {
          document.removeEventListener("visibilitychange", onVis);
          kick();
        }
      };
      document.addEventListener("visibilitychange", onVis);
    }

    return () => {
      io?.disconnect();
      tagged.forEach((s) => s.classList.remove("vf-reveal", "vf-sreveal", "vf-in"));
    };
  }, []);
}

export default function SiteShell({ children }: { children: ReactNode }) {
  const p = usePalette();
  useSectionReveal();
  return (
    <div style={{ background: p.bg, color: p.ink, minHeight: "100vh", transition: "background .4s,color .4s", overflowX: "hidden" }}>
      <a href="#top" className="vf-skip">Skip to main content</a>
      <ScrollProgress />
      <TopTicker />
      <Header />
      <main id="top" tabIndex={-1}>{children}</main>
      <Footer />
      <WhatsAppButton />
      <AccessibilityToggle />
    </div>
  );
}
