# Ironclad Heating & Air — Build Plan

Company: Ironclad Heating & Air · 24/7 emergency HVAC repair, Greater Boston Metro · licensed & insured, family-owned since 2009 · Tagline: "Fast, Reliable Comfort — Day or Night." · Phone: (617) 555-0199

Conventions (stack, tokens, rules, architecture) live in `CLAUDE.md` at project root — don't repeat them here, just build to them. Work phase by phase; verify each phase before starting the next. Don't skip ahead.

---

## Phase 1 — Foundation
Build, in order:
1. `lib/constants.ts` — phone number, company info, testimonials array, FAQ array, stats array, service area towns array (all example content, clearly editable)
2. Design tokens as CSS variables / Tailwind theme extension (per CLAUDE.md)
3. `context/CallModalContext.tsx` — `CallModalProvider` + `useCallModal()` hook
4. `app/layout.tsx` — Geist font setup, Metadata API (title, description, OG tags), `LocalBusiness` JSON-LD pulling `areaServed` from `lib/constants.ts` (no street address)

**Verify before moving on:** `openCallModal()` is importable and callable from a throwaway test button; JSON-LD validates in Google's Rich Results Test.

## Phase 2 — Conversion Shell
Build: `Header`, `Hero`, `CallModal`, `StickyMobileCTA`, `Footer` — the entire "call now" loop.

- `Header.tsx`: sticky, logo, desktop inline anchor nav (Services/Advantage/Reviews/FAQ) at lg+, hamburger trigger below lg. CTA: icon-only phone button below lg (opens modal), full "Call Now" button at lg+ only — no duplication with the sticky bar below lg.
- `Hero.tsx`: headline "Heat's Out? AC Down? We're Already On Our Way." · subhead "24/7 emergency HVAC repair across Greater Boston. Licensed, insured, and on-site fast." · CTA opens modal · hero visual: AI-generated illustrated/photographic technician-and-truck image, brand-matched; if generation fails, fall back to a navy-to-transparent gradient block with a large centered wrench/technician icon — never a broken image reference. Alt text required either way.
- `CallModal.tsx`: shadcn `Dialog`, reads context. Content: Ironclad icon, headline "Call Ironclad Now", large phone number as `tel:` link, one line "Live dispatch, day or night.", close button.
- `StickyMobileCTA.tsx`: fixed bottom bar, below lg only, "Call Now" + phone icon, opens modal.
- `Footer.tsx`: minimal — company name + tagline, phone (opens modal, not a raw `tel:` link), license placeholder, copyright. Nothing else — no links, no social icons, no newsletter signup.

**Verify before moving on:**
- Modal opens identically from Header and Hero (proves shared context, not duplicate instances)
- Focus-trap, Escape-close, and focus-return all work
- Sticky bar shows only below lg
- Header switches hamburger → inline nav exactly at 1024px — test 1023px vs 1024px

## Phase 3 — Content Sections
Build in this order (proof stack goes macro → micro: stats first, then case stories, then first-person testimonials):

**TrustBar** — "24/7 Emergency Service" · "Licensed & Insured" · "Family-Owned Since 2009" · "4.9★ Rated"

**Services** (`id="services"`) — 3-column grid: AC Repair, Furnace Repair, Emergency HVAC. Icon + 1-line description each, no individual CTAs.

**IroncladAdvantage** (`id="advantage"`) — 6 glass cards, 2x3 grid. Icons: Phone, ShieldCheck, BadgeCheck, Wrench, Clock, CheckCircle:
- 24/7 Live Dispatch — "A real person answers, day or night. Never a voicemail."
- Upfront Diagnosis Promise — "You approve the plan before any repair work starts. No surprises on the invoice."
- Licensed, Insured & Background-Checked — "Every technician is vetted before they ever set foot in your home."
- 1-Year Workmanship Warranty — "Every repair is backed by a full year of parts-and-labor coverage."
- Fully-Stocked Trucks — "Most repairs finished in a single visit — no waiting on parts."
- On-Time Arrival Guarantee — "We call 30 minutes out, every time, so you're never left guessing."

**ResultsBand** — navy strip, Geist Mono numerals: "12,400+ Emergency Calls Answered Since 2009" · "92% First-Visit Fix Rate" · "Average Arrival Time: 47 Minutes" · "4.9★ Average Rating Across 600+ Reviews"

**BeforeAfter** — 3 cards, Problem/Response/Result format:
1. *AC Failure During a Heatwave* — Problem: "A Newton family's AC died on the hottest night of the summer with two young kids in the house." Response: "Call answered live at 11:40pm. Technician on-site within 50 minutes." Result: "Failed capacitor diagnosed and replaced on the spot — AC running again before midnight."
2. *Furnace Out Before a Snowstorm* — Problem: "A Somerville homeowner's furnace failed the morning a snowstorm was forecasted, temps dropping into the teens." Response: "Technician arrived same-day and walked the homeowner through the failed ignitor before starting work." Result: "Furnace fully operational within two hours — heat never lost through the storm."
3. *The Issue Other Contractors Missed* — Problem: "A Quincy homeowner had two previous contractors 'fix' a recurring AC issue that kept coming back within weeks." Response: "Ironclad ran a full diagnostic instead of a quick patch and found a refrigerant leak the prior contractors missed." Result: "Repaired once, correctly — no repeat visits, no recurring issue."

**Testimonials** (`id="reviews"` — note: anchor id differs from the component filename, keep decoupled) — glass cards, star ratings in `--color-rating`:
- "Called at 11pm during a heatwave — tech was at our door in under an hour and had the AC running again before midnight." — Dave, Newton
- "Furnace died the morning of a snowstorm. They explained exactly what broke and why, no upsell pressure." — Karen, Somerville
- "Quoted me the plan before touching anything. Nice change from contractors who surprise you at the end." — Marcus, Quincy
- "Third time using them for our rental properties. Always on time, always clean work." — Priya, Brookline
- "Weekend emergency, no overtime scare-tactics, just fixed it right." — Tom, Waltham

**MidPageCTA** — placed after Testimonials, band with headline + CTA (opens modal)

**FAQ** (`id="faq"`) — accordion, 7 items, example content:
- "How fast can you actually get here?" — "Most calls get a technician on-site within an hour, day or night. You get a live person on the phone, not a call center voicemail."
- "Do you charge more for nights, weekends, or holidays?" — "No overtime scare-tactics or hidden surcharges. You're quoted a plan before any work starts, regardless of when you call."
- "Are your technicians actually licensed and insured?" — "Every technician is licensed, insured, and background-checked before they're ever sent to a home."
- "What if the problem isn't fixable in one visit?" — "Fully-stocked trucks mean most repairs finish same-visit. If a part needs to be special-ordered, you'll know exactly what to expect."
- "How do I know I won't get surprise charges on the invoice?" — "You approve the plan after diagnosis, before any repair work begins. What you agree to is what you get."
- "Is it worth calling for a smaller issue, or should I wait?" — "Small HVAC issues rarely stay small. A quick diagnostic call now is almost always better than an emergency call later."
- "What if I'm not satisfied with the repair?" — "Every repair is backed by a 1-year workmanship warranty on parts and labor."

**ServiceArea** (`id="service-area"`) — short paragraph + 6–8 fictional Greater Boston towns (this list also feeds JSON-LD `areaServed`)

**FinalCTA** — full-width navy band, centered headline "Don't Wait On Comfort.", CTA (opens modal)

**Verify before moving on:**
- All 5 CTAs (Header, Hero, MidPageCTA, FinalCTA, StickyMobileCTA) open the same modal instance, not 5 separate ones
- Anchor links land with header offset applied — heading isn't hidden behind sticky header

## Phase 4 — Interaction Layer
Build: `MobileNav.tsx` (shadcn `Sheet`, slide-in below lg, anchor links + Call Now button, auto-closes if modal opens), `BackToTop.tsx` (appears after scrolling past Hero, smooth-scrolls to top, offset above sticky bar on mobile), scroll-reveal on all sections, `prefers-reduced-motion` handling.

**Verify before moving on:**
- Toggle OS reduced-motion — confirm animations actually stop
- Back-to-top doesn't overlap the sticky bar at mobile widths
- Mobile nav closes automatically when modal opens

## Phase 5 — SEO / Accessibility Pass
- Re-check Metadata API output and JSON-LD in Rich Results Test
- Alt text audit across all images including fallback blocks
- Run Lighthouse/axe — specifically check `--color-text-secondary` on glass backgrounds and `--color-text-on-accent` on orange buttons (both flagged as untested in CLAUDE.md)
- Full keyboard-nav pass: tab through header → mobile nav → modal → back-to-top

**Verify:** Lighthouse accessibility score, both flagged contrast pairs pass WCAG AA.
