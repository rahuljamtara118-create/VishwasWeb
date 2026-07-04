"use client";
import { CSSProperties, useEffect, useState } from "react";

/**
 * Rotating hook line beside the open-account CTAs. Each phrase slides up +
 * fades in on the shared easing curve, advancing every `interval` ms.
 * - Zero layout shift: fixed line height, overflow hidden.
 * - Screen readers get one static label with all phrases (no re-announcing).
 * - Freezes on the first phrase under prefers-reduced-motion or the
 *   accessibility toggle (checked every tick, so flipping the toggle stops it).
 */
export default function RotatingTagline({
  lines, interval = 2000, style,
}: { lines: string[]; interval?: number; style?: CSSProperties }) {
  const [i, setI] = useState(0);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const frozen = () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("a11y");
    if (frozen()) return; // static first phrase
    setAnimate(true);
    const id = setInterval(() => {
      if (frozen()) return; // toggle flipped mid-session: hold current phrase
      setI((v) => (v + 1) % lines.length);
    }, interval);
    return () => clearInterval(id);
  }, [lines.length, interval]);

  return (
    <p aria-label={lines.join(" · ")} style={{ height: 24, overflow: "hidden", margin: 0, ...style }}>
      <span key={i} aria-hidden="true" className={animate ? "vf-tagline-in" : undefined} style={{ display: "inline-block" }}>
        {lines[i]}
      </span>
    </p>
  );
}
