"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { usePalette } from "@/lib/palette";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const p = usePalette();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(dark ? "light" : "dark")}
      title="Toggle theme" aria-label="Toggle light or dark theme"
      style={{
        width: 38, height: 38, borderRadius: 11, border: `1px solid ${p.hair}`,
        background: "transparent", color: p.ink, cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center", transition: ".2s",
      }}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
