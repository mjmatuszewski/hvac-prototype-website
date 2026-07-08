"use client";

import { useCallModal } from "@/context/CallModalContext";
import { Phone } from "lucide-react";

export default function MidPageCTA() {
  const { openCallModal } = useCallModal();

  return (
    <div
      data-reveal
      className="w-full py-16 px-4 sm:px-6 text-center"
      style={{ background: "var(--color-surface-elevated)" }}
    >
      <div className="mx-auto max-w-2xl flex flex-col items-center gap-6">
        <h2
          className="text-3xl sm:text-4xl font-black"
          style={{ color: "var(--color-text-primary)" }}
        >
          Still on the fence? Don&apos;t be.
        </h2>
        <p className="text-lg" style={{ color: "var(--color-text-secondary)" }}>
          A live dispatcher is standing by. No voicemail, no callback window, no wait.
        </p>
        <button
          type="button"
          onClick={openCallModal}
          className="
            flex items-center gap-3
            px-8 py-4 rounded-full
            text-base font-black
            transition-all duration-150
            hover:opacity-90 active:scale-95
          "
          style={{
            background: "var(--color-accent)",
            color: "var(--color-text-on-accent)",
            boxShadow: "var(--shadow-glow-accent)",
          }}
        >
          <Phone className="w-5 h-5" aria-hidden="true" />
          Call Now — We Answer Live
        </button>
      </div>
    </div>
  );
}
