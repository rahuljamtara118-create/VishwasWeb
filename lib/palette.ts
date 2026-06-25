"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

// Brand constants (unchanged across themes)
export const ACCENT2 = "#FAB804";
export const POS_LIGHT = "#0E9F6E";
export const POS_DARK = "#34D399";
export const NEG_LIGHT = "#E02424";
export const NEG_DARK = "#F87171";

export type Palette = {
  bg: string; ink: string; inkSoft: string; hair: string; hairStrong: string;
  headerBg: string; tickerBg: string; cardBg: string; bandBg: string; resultBg: string;
  cardShadow: string; chipBg: string; chipBd: string;
  blob1: string; mailWin: string; mailBar: string;
  inputBg: string; chartBg: string; ghostNum: string; accentSoft: string;
  accent: string; accentGlow: string; accentFaint: string; accent2dark: string;
  darkBand: string; ctaBg: string;
  accent2: string; pos: string; neg: string; dark: boolean;
};

export const lightP: Palette = {
  bg: "#FFFFFF", ink: "#0B1B3F", inkSoft: "#5A6B8C", hair: "#E7ECF4", hairStrong: "#D3DBEA",
  headerBg: "rgba(255,255,255,.82)", tickerBg: "#F6F8FC", cardBg: "#FFFFFF", bandBg: "#F6F8FC", resultBg: "#F1F5FB",
  cardShadow: "rgba(11,27,63,.10)", chipBg: "rgba(0,37,142,.05)", chipBd: "rgba(0,37,142,.12)",
  blob1: "rgba(0,37,142,.10)", mailWin: "#FFFFFF", mailBar: "#F6F8FC",
  inputBg: "#FFFFFF", chartBg: "#F1F5FB", ghostNum: "rgba(0,37,142,.05)", accentSoft: "rgba(0,37,142,.08)",
  accent: "#00258E", accentGlow: "rgba(0,37,142,.28)", accentFaint: "rgba(0,37,142,.05)", accent2dark: "#C98A00",
  darkBand: "#001D47", ctaBg: "linear-gradient(135deg,#00258E,#001D47)",
  accent2: ACCENT2, pos: POS_LIGHT, neg: NEG_LIGHT, dark: false,
};

export const darkP: Palette = {
  bg: "#0A1124", ink: "#F1F4FA", inkSoft: "#9BA8C4", hair: "rgba(255,255,255,.10)", hairStrong: "rgba(255,255,255,.18)",
  headerBg: "rgba(10,17,36,.82)", tickerBg: "#0D1530", cardBg: "#121C36", bandBg: "#0D1530", resultBg: "#0A1124",
  cardShadow: "rgba(0,0,0,.5)", chipBg: "rgba(250,184,4,.10)", chipBd: "rgba(250,184,4,.25)",
  blob1: "rgba(0,89,255,.22)", mailWin: "#121C36", mailBar: "#0D1530",
  inputBg: "#0A1124", chartBg: "#0A1124", ghostNum: "rgba(255,255,255,.05)", accentSoft: "rgba(0,89,255,.18)",
  accent: "#2E6BFF", accentGlow: "rgba(46,107,255,.35)", accentFaint: "rgba(46,107,255,.12)", accent2dark: "#FAB804",
  darkBand: "#05091A", ctaBg: "linear-gradient(135deg,#0A1A4D,#001D47)",
  accent2: ACCENT2, pos: POS_DARK, neg: NEG_DARK, dark: true,
};

/** Returns the active palette. Defaults to light until mounted (avoids hydration mismatch). */
export function usePalette(): Palette {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && resolvedTheme === "dark" ? darkP : lightP;
}
