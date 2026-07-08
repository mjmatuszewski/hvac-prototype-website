"use client";

import { createContext, useContext, useState, useCallback } from "react";

interface CallModalContextValue {
  isOpen: boolean;
  openCallModal: () => void;
  closeCallModal: () => void;
}

const CallModalContext = createContext<CallModalContextValue | null>(null);

export function CallModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openCallModal = useCallback(() => setIsOpen(true), []);
  const closeCallModal = useCallback(() => setIsOpen(false), []);

  return (
    <CallModalContext.Provider value={{ isOpen, openCallModal, closeCallModal }}>
      {children}
    </CallModalContext.Provider>
  );
}

export function useCallModal(): CallModalContextValue {
  const ctx = useContext(CallModalContext);
  if (!ctx) {
    throw new Error("useCallModal must be used inside <CallModalProvider>");
  }
  return ctx;
}
