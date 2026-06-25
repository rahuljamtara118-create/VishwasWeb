"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import CallbackModal from "@/components/CallbackModal";

type ModalCtx = { open: () => void; close: () => void };
const Ctx = createContext<ModalCtx>({ open: () => {}, close: () => {} });

export function useModal() {
  return useContext(Ctx);
}

export function ModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Ctx.Provider value={{ open: () => setIsOpen(true), close: () => setIsOpen(false) }}>
      {children}
      <CallbackModal open={isOpen} onClose={() => setIsOpen(false)} />
    </Ctx.Provider>
  );
}
