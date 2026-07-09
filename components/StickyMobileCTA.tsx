"use client";

import { useCallModal } from "@/context/CallModalContext";
import { COMPANY_PHONE } from "@/lib/constants";
import { Phone } from "lucide-react";

export default function StickyMobileCTA() {
  const { openCallModal } = useCallModal();

  return (
    <div
      className="fixed bottom-0 inset-x-0 lg:hidden flex"
      style={{
        zIndex: "var(--z-sticky-bar)",
        height: "var(--sticky-bar-height)",
      }}
    >
      <button
        type="button"
        onClick={openCallModal}
        className="
          flex-1 flex items-center justify-center gap-3
          text-base font-black
          transition-colors active:opacity-90
        "
        style={{
          background: "var(--color-accent)",
          color: "var(--color-text-on-accent)",
        }}
      >
        <Phone className="w-5 h-5" aria-hidden="true" />
        Call Now — {COMPANY_PHONE}
      </button>
    </div>
  );
}
