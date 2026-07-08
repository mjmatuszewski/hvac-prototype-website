"use client";

import { useCallModal } from "@/context/CallModalContext";
import { Phone, Wrench } from "lucide-react";

export default function Hero() {
  const { openCallModal } = useCallModal();

  return (
    <section
      className="relative w-full min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-4 sm:px-6 py-20 overflow-hidden"
      style={{ background: "var(--color-bg)" }}
    >
      {/* Background gradient blob */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 30%, rgba(15,45,76,0.7) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12 max-w-6xl w-full mx-auto">

        {/* Copy */}
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            Emergency HVAC Repair. Greater Boston.
          </p>

          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight tracking-tight mb-6"
            style={{ color: "var(--color-text-primary)" }}
          >
            Heat&apos;s Out?<br />
            AC Down?<br />
            <span style={{ color: "var(--color-accent)" }}>We&apos;re Already<br />On Our Way.</span>
          </h1>

          <p
            className="text-xl sm:text-2xl max-w-lg mb-10 leading-relaxed"
            style={{ color: "var(--color-text-secondary)" }}
          >
            Emergency HVAC repair across Greater Boston. Licensed, insured, and on-site fast.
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
            Call Now. We Answer Live.
          </button>
        </div>

        {/* Hero visual — fallback gradient block (replace with AI-generated image when available) */}
        <div
          className="flex-1 w-full max-w-md lg:max-w-lg aspect-square lg:aspect-[4/3] rounded-[20px] flex flex-col items-center justify-center gap-4"
          role="img"
          aria-label="Ironclad Heating & Air technician ready to respond to your emergency"
          style={{
            background:
              "linear-gradient(135deg, var(--color-surface) 0%, var(--color-surface-elevated) 100%)",
            border: "1px solid var(--color-glass-border)",
          }}
        >
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,107,53,0.12)" }}
            aria-hidden="true"
          >
            <Wrench
              className="w-12 h-12"
              style={{ color: "var(--color-accent)" }}
            />
          </div>
          <p
            className="text-sm font-medium text-center px-8"
            style={{ color: "var(--color-text-secondary)" }}
            aria-hidden="true"
          >
            Fast. Licensed. On-site when you need it most.
          </p>
        </div>

      </div>
    </section>
  );
}
