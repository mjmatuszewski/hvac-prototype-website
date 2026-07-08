"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.75);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className="
        fixed right-4 lg:right-6
        bottom-[calc(var(--sticky-bar-height)+16px)] lg:bottom-6
        w-11 h-11 rounded-full
        flex items-center justify-center
        transition-all duration-150
        hover:opacity-90 active:scale-95
        shadow-md
      "
      style={{
        zIndex: "var(--z-back-to-top)",
        background: "var(--color-surface-elevated)",
        color: "var(--color-text-primary)",
        border: "1px solid var(--color-border)",
        boxShadow: "var(--shadow-md)",
      }}
    >
      <ArrowUp className="w-5 h-5" aria-hidden="true" />
    </button>
  );
}
