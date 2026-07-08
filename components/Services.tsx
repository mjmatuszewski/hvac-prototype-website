import { SERVICES } from "@/lib/constants";
import { Wind, Flame, Zap, type LucideIcon } from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = { Wind, Flame, Zap };

export default function Services() {
  return (
    <section
      id="services"
      className="w-full py-20 px-4 sm:px-6"
      style={{
        background: "var(--color-bg)",
        scrollMarginTop: "calc(var(--header-height) + 16px)",
      }}
    >
      <div className="mx-auto max-w-6xl">
        <h2
          className="text-4xl sm:text-5xl font-black text-center mb-4"
          style={{ color: "var(--color-text-primary)" }}
        >
          What We Fix
        </h2>
        <p
          className="text-center text-lg mb-12 max-w-xl mx-auto"
          style={{ color: "var(--color-text-secondary)" }}
        >
          Every call is answered live. Every job is done right the first time.
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {SERVICES.map(({ icon, title, description }, i) => {
            const Icon = ICON_MAP[icon];
            return (
              <li
                key={title}
                data-reveal
                data-reveal-delay={String(i * 80)}
                className="flex flex-col items-center text-center p-8 rounded-[20px]"
                style={{
                  background: "var(--color-glass-bg)",
                  backdropFilter: "blur(16px) saturate(140%)",
                  border: "1px solid var(--color-glass-border)",
                  boxShadow: "var(--shadow-glass-top)",
                }}
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mb-5"
                  style={{ background: "rgba(255,107,53,0.12)" }}
                >
                  {Icon && (
                    <Icon
                      className="w-7 h-7"
                      style={{ color: "var(--color-accent)" }}
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3
                  className="text-lg font-black mb-2"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                  {description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
