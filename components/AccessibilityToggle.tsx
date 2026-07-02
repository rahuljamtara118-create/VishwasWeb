"use client";
import { useEffect, useState } from "react";

/**
 * One-click accessibility mode. Toggles the `a11y` class on <html>, which the
 * global stylesheet uses to apply AA contrast, strong focus rings, paused
 * motion, underlined links and larger targets — WITHOUT altering the default
 * approved design. State persists across visits via localStorage.
 */
export default function AccessibilityToggle() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("vf-a11y") === "1";
    setOn(saved);
    document.documentElement.classList.toggle("a11y", saved);
  }, []);

  const toggle = () => {
    const next = !on;
    setOn(next);
    document.documentElement.classList.toggle("a11y", next);
    try { localStorage.setItem("vf-a11y", next ? "1" : "0"); } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Turn off accessibility mode" : "Turn on accessibility mode"}
      title={on ? "Accessibility mode: on" : "Accessibility mode"}
      style={{
        position: "fixed", left: 24, bottom: 24, zIndex: 80,
        width: 52, height: 52, borderRadius: "50%",
        background: on ? "#0B57D0" : "#00258E", color: "#fff",
        border: `2px solid ${on ? "#FAB804" : "transparent"}`,
        cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 8px 24px rgba(0,37,142,.4)", transition: "transform .15s, background .2s",
      }}
      onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
      onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
    >
      {/* Universal-access figure */}
      <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
        <circle cx="12" cy="3.8" r="2" />
        <path d="M20 8.2c0 .5-.4.9-.9.9h-4.1v3.1l1.7 6.4c.15.55-.18 1.05-.7 1.2-.53.14-1.05-.18-1.2-.7L13.2 14h-.9-1.6l-1.4 5.1c-.15.52-.67.84-1.2.7-.52-.15-.85-.65-.7-1.2l1.7-6.4V9.1H4.9c-.5 0-.9-.4-.9-.9s.4-.9.9-.9h14.2c.5 0 .9.4.9.9z" />
      </svg>
    </button>
  );
}
