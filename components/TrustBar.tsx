import { Clock, ShieldCheck, Users, Star } from "lucide-react";

const SIGNALS = [
  { icon: Clock,       label: "Fast Response Times" },
  { icon: ShieldCheck, label: "Licensed & Insured" },
  { icon: Users,       label: "Family-Owned Since 2009" },
  { icon: Star,        label: "4.9★ Rated" },
];

export default function TrustBar() {
  return (
    <div
      data-reveal
      className="w-full py-4 px-4 sm:px-6"
      style={{
        background: "var(--color-surface)",
        borderBottom: "1px solid var(--color-border)",
      }}
    >
      <ul className="mx-auto max-w-6xl flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        {SIGNALS.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="flex items-center gap-2 text-sm font-medium"
            style={{ color: "var(--color-text-secondary)" }}
          >
            <Icon
              className="w-4 h-4 shrink-0"
              style={{ color: "var(--color-accent)" }}
              aria-hidden="true"
            />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
