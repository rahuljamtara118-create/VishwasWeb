"use client";
import { useEffect, useRef } from "react";

/** Slim gradient bar at the top edge tracking scroll position. rAF-throttled. */
export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      // window.scrollY is reliable across browsers (documentElement.scrollTop
      // is unreliable in Safari); scrollingElement covers the rest.
      const se = document.scrollingElement || document.documentElement;
      const y = window.scrollY || window.pageYOffset || se.scrollTop || 0;
      const max = se.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
      el.style.width = pct + "%";
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return <div ref={ref} className="vf-progress" aria-hidden="true" />;
}
