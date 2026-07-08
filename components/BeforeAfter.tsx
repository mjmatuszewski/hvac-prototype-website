import { CASE_STUDIES } from "@/lib/constants";
import { AlertTriangle, Zap, CheckCircle, Sun, Snowflake, Search, type LucideIcon } from "lucide-react";

const STEPS = [
  { icon: AlertTriangle, label: "Problem", color: "#EF4444" },
  { icon: Zap,           label: "Response", color: "var(--color-accent)" },
  { icon: CheckCircle,   label: "Result",  color: "#22C55E" },
] as const;

const CARD_ICONS: LucideIcon[] = [Sun, Snowflake, Search];

export default function BeforeAfter() {
  return (
    <section
      className="w-full py-20 px-4 sm:px-6"
      style={{ background: "var(--color-bg)" }}
    >
      <div className="mx-auto max-w-6xl">
        <h2
          className="text-4xl sm:text-5xl font-black text-center mb-4"
          style={{ color: "var(--color-text-primary)" }}
        >
          Real Calls. Real Results.
        </h2>
        <p
          className="text-center text-lg mb-12 max-w-xl mx-auto"
          style={{ color: "var(--color-text-secondary)" }}
        >
          Not case studies. Actual dispatches.
        </p>

        <ul className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CASE_STUDIES.map(({ title, problem, response, result }, i) => {
            const CardIcon = CARD_ICONS[i];
            return (
            <li
              key={title}
              data-reveal
              data-reveal-delay={String(i * 80)}
              className="flex flex-col p-6 rounded-[20px] gap-5"
              style={{
                background: "var(--color-glass-bg)",
                backdropFilter: "blur(16px) saturate(140%)",
                border: "1px solid var(--color-glass-border)",
                boxShadow: "var(--shadow-glass-top)",
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: "rgba(255,107,53,0.12)" }}
                >
                  <CardIcon
                    className="w-4 h-4"
                    style={{ color: "var(--color-accent)" }}
                    aria-hidden="true"
                  />
                </div>
                <h3
                  className="text-base font-black"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {title}
                </h3>
              </div>

              {([
                [STEPS[0], problem],
                [STEPS[1], response],
                [STEPS[2], result],
              ] as const).map(([step, text]) => {
                const Icon = step.icon;
                return (
                  <div key={step.label} className="flex gap-3">
                    <div className="shrink-0 mt-0.5">
                      <Icon
                        className="w-4 h-4"
                        style={{ color: step.color }}
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <span
                        className="block text-xs font-semibold uppercase tracking-wider mb-1"
                        style={{ color: step.color }}
                      >
                        {step.label}
                      </span>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "var(--color-text-secondary)" }}
                      >
                        {text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </li>
          );
          })}
        </ul>
      </div>
    </section>
  );
}
