import { SERVICE_AREA_TOWNS } from "@/lib/constants";
import { MapPin } from "lucide-react";

export default function ServiceArea() {
  return (
    <section
      id="service-area"
      data-reveal
      className="w-full py-16 px-4 sm:px-6"
      style={{
        background: "var(--color-surface)",
        scrollMarginTop: "calc(var(--header-height) + 16px)",
      }}
    >
      <div className="mx-auto max-w-3xl text-center">
        <div className="flex justify-center mb-4">
          <MapPin
            className="w-6 h-6"
            style={{ color: "var(--color-accent)" }}
            aria-hidden="true"
          />
        </div>
        <h2
          className="text-3xl sm:text-4xl font-black mb-4"
          style={{ color: "var(--color-text-primary)" }}
        >
          Greater Boston Service Area
        </h2>
        <p
          className="text-lg leading-relaxed mb-8 max-w-xl mx-auto"
          style={{ color: "var(--color-text-secondary)" }}
        >
          We&apos;re a dispatch-based operation covering the Greater Boston metro. If you&apos;re in one of the towns below, we can have a technician at your door fast — day or night.
        </p>

        <ul
          className="flex flex-wrap justify-center gap-3"
          aria-label="Service area towns"
        >
          {SERVICE_AREA_TOWNS.map((town) => (
            <li
              key={town}
              className="px-4 py-2 rounded-full text-sm font-medium"
              style={{
                background: "var(--color-glass-bg)",
                border: "1px solid var(--color-glass-border)",
                color: "var(--color-text-secondary)",
              }}
            >
              {town}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
