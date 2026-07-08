import { TESTIMONIALS } from "@/lib/constants";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} aria-hidden="true" style={{ color: "var(--color-rating)" }}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="reviews"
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
          What Customers Say
        </h2>
        <p
          className="text-center text-lg mb-12 max-w-xl mx-auto"
          style={{ color: "var(--color-text-secondary)" }}
        >
          4.9 stars across 600+ reviews. Here&apos;s a few.
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map(({ quote, author, location, rating }, i) => (
            <li
              key={author}
              data-reveal
              data-reveal-delay={String(i * 80)}
              className="flex flex-col justify-between p-6 rounded-[20px] gap-4"
              style={{
                background: "var(--color-glass-bg)",
                backdropFilter: "blur(16px) saturate(140%)",
                border: "1px solid var(--color-glass-border)",
                boxShadow: "var(--shadow-glass-top)",
              }}
            >
              <blockquote
                className="text-sm leading-relaxed flex-1"
                style={{ color: "var(--color-text-primary)" }}
              >
                &ldquo;{quote}&rdquo;
              </blockquote>

              <div className="flex items-end justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <p className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>
                    {author}
                  </p>
                  <p className="text-xs" style={{ color: "var(--color-text-secondary)" }}>
                    {location}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <Stars count={rating} />
                  <span
                    className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-full"
                    style={{
                      background: "rgba(34,197,94,0.12)",
                      color: "#22C55E",
                      border: "1px solid rgba(34,197,94,0.25)",
                    }}
                  >
                    ✓ Verified
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
