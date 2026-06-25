"use client";
import { ThemeProvider } from "next-themes";
import { ModalProvider } from "@/lib/modal";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <ModalProvider>{children}</ModalProvider>
    </ThemeProvider>
  );
}
