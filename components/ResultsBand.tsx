"use client";

import { useEffect, useRef, useState } from "react";
import { STATS } from "@/lib/constants";

// Parse a display value like "12,400+" or "4.9★" into numeric parts
type ParsedStat = {
  to: number;
  decimals: number;
  prefix: string;
  suffix: string;
  format: (n: number) => string;
};

function parseStat(value: string): ParsedStat {
  // "12,400+" → 12400, suffix "+"
  // "92%"     → 92, suffix "%"
  // "47 min"  → 47, suffix " min"
  // "4.9★"   → 4.9, suffix "★", decimals 1
  const clean = value.replace(/,/g, "");
  const match = clean.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { to: 0, decimals: 0, prefix: "", suffix: "", format: () => value };
  const [, prefix, numStr, suffix] = match;
  const to = parseFloat(numStr);
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;

  function format(n: number): string {
    const rounded = n.toFixed(decimals);
    // Re-insert thousands comma for large numbers
    const [intPart, fracPart] = rounded.split(".");
    const intFormatted = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    const numStr = fracPart !== undefined ? `${intFormatted}.${fracPart}` : intFormatted;
    return `${prefix}${numStr}${suffix}`;
  }

  return { to, decimals, prefix, suffix, format };
}

function useCountUp(to: number, decimals: number, active: boolean, duration = 1400) {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const prefersReduced = useRef(false);

  useEffect(() => {
    prefersReduced.current =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (!active) return;
    if (prefersReduced.current) {
      setValue(to);
      return;
    }
    startRef.current = null;
    const step = (ts: number) => {
      if (startRef.current === null) startRef.current = ts;
      const elapsed = ts - startRef.current;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out-expo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setValue(parseFloat((eased * to).toFixed(decimals)));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      }
    };
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [active, to, decimals, duration]);

  return value;
}

function StatItem({ value, label }: { value: string; label: string }) {
  const parsed = parseStat(value);
  const ref = useRef<HTMLLIElement>(null);
  const [active, setActive] = useState(false);
  const animated = useCountUp(parsed.to, parsed.decimals, active);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setActive(true); observer.disconnect(); } },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <li ref={ref} className="flex flex-col items-center gap-2">
      <span
        className="text-4xl sm:text-5xl font-black tracking-tight tabular-nums"
        style={{ color: "var(--color-text-primary)" }}
      >
        {active ? parsed.format(animated) : value}
      </span>
      <span
        className="text-xs sm:text-sm leading-snug max-w-[140px] text-center"
        style={{ color: "var(--color-text-secondary)" }}
      >
        {label}
      </span>
    </li>
  );
}

export default function ResultsBand() {
  return (
    <div
      data-reveal
      className="w-full py-14 px-4 sm:px-6"
      style={{ background: "var(--color-surface-elevated)" }}
    >
      <ul className="mx-auto max-w-6xl grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        {STATS.map(({ value, label }) => (
          <StatItem key={label} value={value} label={label} />
        ))}
      </ul>
    </div>
  );
}
