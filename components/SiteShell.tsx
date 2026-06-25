"use client";
import { ReactNode } from "react";
import { usePalette } from "@/lib/palette";
import TopTicker from "./TopTicker";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";

export default function SiteShell({ children }: { children: ReactNode }) {
  const p = usePalette();
  return (
    <div style={{ background: p.bg, color: p.ink, minHeight: "100vh", transition: "background .4s,color .4s", overflowX: "hidden" }}>
      <TopTicker />
      <Header />
      <main id="top">{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
