"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Smoothly tweens a displayed number toward `value` whenever it changes
 * (e.g. SIP projected value as sliders move) instead of jumping. Respects
 * reduced-motion / accessibility mode (snaps instantly).
 */
export default function TweenNumber({
  value, format, duration = 420,
}: { value: number; format: (n: number) => string; duration?: number }) {
  const [shown, setShown] = useState(value);
  const shownRef = useRef(value);
  const raf = useRef(0);

  useEffect(() => {
    const reduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("a11y");
    const from = shownRef.current;
    const to = value;
    if (reduced || from === to) { shownRef.current = to; setShown(to); return; }
    cancelAnimationFrame(raf.current);
    const t0 = performance.now();
    const tick = (t: number) => {
      const pr = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - pr, 3); // ease-out cubic
      const v = from + (to - from) * eased;
      shownRef.current = v;
      setShown(v);
      if (pr < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [value, duration]);

  return <>{format(shown)}</>;
}
