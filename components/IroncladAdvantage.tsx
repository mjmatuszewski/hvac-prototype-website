import { ADVANTAGE_ITEMS } from "@/lib/constants";
import {
  Phone,
  ShieldCheck,
  BadgeCheck,
  Wrench,
  Clock,
  CheckCircle,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  Phone,
  ShieldCheck,
  BadgeCheck,
  Wrench,
  Clock,
  CheckCircle,
};

export default function IroncladAdvantage() {
  return (
    <section
      id="advantage"
      className="w-full py-20 px-4 sm:px-6"
      style={{
        background: "var(--color-surface)",
        scrollMarginTop: "calc(var(--header-height) + 16px)",
      }}
    >
      <div className="mx-auto max-w-6xl">
        <h2
          className="text-4xl sm:text-5xl font-black text-center mb-4"
          style={{ color: "var(--color-text-primary)" }}
        >
          The Ironclad Advantage
        </h2>
        <p className="text-secondary text-center text-lg mb-12 max-w-xl mx-auto">
          Not just faster — better. Here&apos;s what you get every single time.
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADVANTAGE_ITEMS.map(({ icon, title, body }, i) => {
            const Icon = ICON_MAP[icon];
            return (
              <li
                key={title}
                data-reveal
                data-reveal-delay={String(i * 80)}
                className="flex flex-col p-6 rounded-[20px]"
                style={{
                  background: "var(--color-glass-bg)",
                  backdropFilter: "blur(16px) saturate(140%)",
                  border: "1px solid var(--color-glass-border)",
                  boxShadow: "var(--shadow-glass-top)",
                }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: "rgba(255,107,53,0.12)" }}
                  >
                    {Icon && (
                      <Icon
                        className="w-5 h-5"
                        style={{ color: "var(--color-accent)" }}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3
                    className="text-base font-black"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {title}
                  </h3>
                </div>
                <p className="text-secondary text-sm leading-relaxed">
                  {body}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
