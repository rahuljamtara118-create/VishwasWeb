"use client";
import { useEffect, useRef, useState } from "react";

// "₹110 Cr+" → prefix "₹", number "110", suffix " Cr+"
const NUM_RE = /^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/;

/**
 * Animates a stat number from 0 to its value the first time it scrolls into
 * view. Content-safe: SSR (and any no-motion context) renders the exact final
 * string — the count-up is a pure enhancement layered on top. Skipped under
 * prefers-reduced-motion and the accessibility toggle.
 */
export default function CountUp({ value, duration = 1200 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);
  const played = useRef(false);

  useEffect(() => {
    const el = ref.current;
    const m = value.match(NUM_RE);
    if (!el || !m) return;
    const reduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("a11y");
    if (reduced || !("IntersectionObserver" in window)) return;

    const target = parseFloat(m[2].replace(/,/g, ""));
    if (!isFinite(target) || target <= 0) return;
    const decimals = m[2].includes(".") ? m[2].split(".")[1].length : 0;
    const grouped = m[2].includes(",");
    const fmt = (n: number) =>
      grouped
        ? n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
        : n.toFixed(decimals);

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || played.current) return;
        played.current = true;
        io.disconnect();
        // t0 comes from the FIRST rAF timestamp, not performance.now():
        // rAF timestamps are vsync times that can PREDATE now() (visibly on
        // slow devices), which made pr negative and the hero stats animate
        // through "₹-2 Cr+" (migration Task 8, bug 5). Clamp pr to [0,1] too.
        let t0: number | null = null;
        const tick = (t: number) => {
          if (t0 === null) t0 = t;
          const pr = Math.min(1, Math.max(0, (t - t0) / duration));
          const eased = 1 - Math.pow(1 - pr, 3); // ease-out cubic
          if (pr < 1) {
            setText(m[1] + fmt(target * eased) + m[3]);
            requestAnimationFrame(tick);
          } else {
            setText(value); // land on the exact original string
          }
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value, duration]);

  // tabular-nums keeps the layout from jittering while digits change
  return <span ref={ref} style={{ fontVariantNumeric: "tabular-nums" }}>{text}</span>;
}
