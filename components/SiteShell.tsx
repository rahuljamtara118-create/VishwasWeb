"use client";
import { ReactNode, useEffect, ViewTransition } from "react";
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
 * we hide just the BELOW-fold sections, then reveal each as it enters view.
 * Skipped entirely under prefers-reduced-motion or the accessibility toggle.
 * No visibilityState gating — that proved unreliable (Safari) and blocked the
 * whole effect; below-fold reveals are safe because a user only reaches them
 * once the tab is visible, and a fallback guards against a missed observer.
 */
function useSectionReveal() {
  useEffect(() => {
    const reduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("a11y");
    if (reduced) return;

    if (!("IntersectionObserver" in window)) return;

    let tagged: HTMLElement[] = [];
    let io: IntersectionObserver | null = null;
    const reveal = (el: HTMLElement) => el.classList.add("vf-in");

    // Run after a frame so layout is settled.
    const raf = requestAnimationFrame(() => {
      const sections = Array.from(document.querySelectorAll("main section")) as HTMLElement[];
      // Only hide sections below the fold; above-fold stays visible (no flash).
      tagged = sections.filter((s) => s.getBoundingClientRect().top > window.innerHeight * 0.9);
      if (!tagged.length) return;
      // Card-grid sections cascade their children (.vf-sreveal); the rest fade
      // in as a block (.vf-reveal).
      tagged.forEach((s) => s.classList.add(s.querySelector(".vf-stagger") ? "vf-sreveal" : "vf-reveal"));
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              reveal(e.target as HTMLElement);
              io!.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0 },
      );
      tagged.forEach((s) => io!.observe(s));
    });

    // Safety net: if the observer never fires for a section that's actually in
    // view (throttled/hidden-then-shown edge cases), reveal in-view ones so
    // nothing can stay hidden. Runs off a timer, which fires even when throttled.
    const fallback = window.setTimeout(() => {
      tagged.forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) reveal(s);
      });
    }, 1200);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fallback);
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
      {/* Whole-screen route transition: old page fades out fast, new page fades
          in with a gentle rise (.vf-page classes in globals.css). The ticker and
          header carry their own view-transition-names, so they stay anchored
          while the content transitions beneath them. */}
      <ViewTransition default="vf-page">
        <main id="top" tabIndex={-1}>{children}</main>
      </ViewTransition>
      <Footer />
      <WhatsAppButton />
      <AccessibilityToggle />
    </div>
  );
}
