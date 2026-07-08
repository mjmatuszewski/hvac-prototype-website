"use client";

import { useCallModal } from "@/context/CallModalContext";
import { Phone } from "lucide-react";

export default function FinalCTA() {
  const { openCallModal } = useCallModal();

  return (
    <div
      data-reveal
      className="w-full py-24 px-4 sm:px-6 text-center"
      style={{ background: "var(--color-surface)" }}
    >
      <div className="mx-auto max-w-2xl flex flex-col items-center gap-6">
        <h2
          className="text-4xl sm:text-5xl lg:text-6xl font-black"
          style={{ color: "var(--color-text-primary)" }}
        >
          Don&apos;t Wait On Comfort.
        </h2>
        <p className="text-lg sm:text-xl" style={{ color: "var(--color-text-secondary)" }}>
          Every hour without heat or AC is one too many. We&apos;re ready right now.
        </p>
        <button
          type="button"
          onClick={openCallModal}
          className="
            flex items-center gap-3
            px-10 py-4 rounded-full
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
          Call Now. We Answer Live.
        </button>
      </div>
    </div>
  );
}
