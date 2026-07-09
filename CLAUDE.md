# Ironclad Heating & Air — Project Instructions

## Overview
Single-page Next.js (App Router) frontend prototype for a fictional emergency HVAC repair company (Mon–Sat, 7 AM–7 PM), Greater Boston Metro. Frontend-only — no backend, no database, no real transactions. This is a prototype; content is example/placeholder unless stated otherwise.

## Tech Stack
- Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, lucide-react
- Font: Archivo (single family — Archivo Black for headlines/CTAs/stat numbers, Archivo Regular/Medium for body) via next/font/google. Replaces the earlier Geist/Geist Mono pairing — one blockier, simpler family instead of two.
- No external state management library — shared modal state via React Context, everything else via local useState

## Immutable Rules
1. NEVER add a contact form, email capture, or any conversion path other than the shared Call modal.
2. NEVER display dollar figures or pricing anywhere on the site.
3. NEVER hand-roll a modal or drawer — use shadcn's `Dialog` (modal) and `Sheet` (mobile nav) primitives.
4. ALWAYS route every CTA through `useCallModal()` from `CallModalContext` — no direct `tel:` links on click, no duplicate `Dialog` instances anywhere in the tree.
5. ALWAYS keep component files under ~600 lines; extract shared copy/data to `lib/constants.ts`.
6. ALWAYS use the z-index tokens below for any fixed/floating element — no ad hoc z-index values.
7. ALWAYS apply `scroll-margin-top` (= header height) to anchor-linked sections so jump-scrolling doesn't hide the heading behind the sticky header.
8. JSON-LD `LocalBusiness` schema: use `areaServed` (town list from constants) — NEVER fabricate a street address. This is a dispatch-based service business.

## Architecture — Shared Call Modal
Header, Hero, MidPageCTA, FinalCTA, StickyMobileCTA, and Footer are unrelated sibling components that all need to trigger the exact same modal instance.

- `context/CallModalContext.tsx`: React Context exposing `{ isOpen, openCallModal, closeCallModal }`, backed by one `useState` in `CallModalProvider`.
- Wrap the page once in `CallModalProvider` (in `app/page.tsx` or `app/layout.tsx`).
- `components/CallModal.tsx` is the only `Dialog` instance in the app — reads state from context.
- Every CTA calls `openCallModal()`. Zero prop drilling.
- Modal returns focus to whichever element triggered it, on close.

## Design Tokens

### Color
```
--color-bg: #070F1A
--color-surface: #0F2D4C
--color-surface-elevated: #16385E
--color-glass-bg: rgba(15,45,76,0.45)      /* cards */
--color-modal-bg: rgba(15,45,76,0.85)      /* modal — separate token from glass-bg */
--color-glass-border: rgba(255,255,255,0.08)
--color-border: rgba(255,255,255,0.10)
--color-accent: #FF6B35                     /* CTAs, sticky bar, hover glows ONLY — never decorative */
--color-accent-hover: #FF8555
--color-accent-active: #E85A2A
--color-text-primary: #F5F7FA
--color-text-secondary: #C4CEDA             /* Brightened from #9AA7B8 — fixes both the flat/bland appearance and the Lighthouse contrast failure flagged earlier. */
--color-text-on-accent: #0B1220             /* Verified: 6.46:1 on --color-accent (#FF6B35) — WCAG AA ✓ */
--color-rating: #FFC857
```

### Typography
Two-family pairing:
- **Archivo** — Black weight (900) for headlines, CTA button text, and stat numerals; Regular (400) for primary body text.
- **IBM Plex Sans** — Medium weight (500) for all secondary/muted text, i.e. anywhere using `--color-text-secondary` (testimonials, FAQ answers, card body copy, hero subhead, footer text, service descriptions, nav links). Loaded via `next/font/google` alongside Archivo. Applied through the shared `.text-secondary` utility class in `globals.css` — never set color/font per-component, so the pairing stays centralized on the token.

No other weights needed for either family.

Scale bumped up one step across the board:
- Body: text-base(16) → text-lg(18)
- Section headings: text-3xl(30) → text-4xl(36)
- Hero headline: text-6xl(60) → text-7xl(72)
- Stat numerals: text-4xl(36) → text-5xl(48), Archivo Black
- Nav links / small labels: keep at text-sm(14)

### Radius
sm=8px · md=12px · lg=20px (glass cards, modal) · full=9999px (CTA pills, sticky bar)

### Shadow
sm: `0 1px 2px rgba(0,0,0,0.3)` · md: `0 8px 24px rgba(0,0,0,0.35)` · glow-accent: `0 0 24px rgba(255,107,53,0.35)` (CTA hover)

### Glass Effect
`backdrop-filter: blur(16px) saturate(140%)`, fill `--color-glass-bg` (cards) or `--color-modal-bg` (modal), 1px `--color-glass-border`, radius-lg. Fallback to solid `--color-surface` if `backdrop-filter` is unsupported.

### Motion
fast=150ms (hover) · base=300ms (modal/drawer) · slow=600ms (scroll-reveal) · ease `cubic-bezier(0.16,1,0.3,1)`. Scroll-reveal: opacity 0→1 + translateY 16px→0 via IntersectionObserver, 80ms stagger. Respect `prefers-reduced-motion` — disable scroll-reveal/parallax when set.

### Breakpoints
sm 640 · md 768 · lg 1024 (nav switches hamburger → inline anchor nav here) · xl 1280

### Z-Index (apply exactly — no exceptions)
```
--z-header: 40
--z-sticky-bar: 40
--z-back-to-top: 45
--z-drawer: 50
--z-modal-backdrop: 60
--z-modal: 61
```

### Layout Variables
`--sticky-bar-height: 64px` (mobile/tablet, below lg). BackToTop sits at `bottom: calc(var(--sticky-bar-height) + 16px)` below lg, `bottom: 24px` at lg+.

## Accessibility
- Alt text on all images, including fallback gradient blocks
- aria-labels on icon-only buttons (hamburger, close, back-to-top, mobile header call icon)
- Modal focus-trapped, keyboard-navigable, returns focus on close
- Respect `prefers-reduced-motion`

## Voice
Blunt, urgent, tradesman tone — not corporate marketing speak. No dollar figures anywhere. No competing actions outside the shared Call modal.
