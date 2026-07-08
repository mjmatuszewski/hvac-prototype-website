"use client";

import { useCallModal } from "@/context/CallModalContext";
import { COMPANY_NAME, COMPANY_PHONE } from "@/lib/constants";
import { Flame, Phone, Menu } from "lucide-react";

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#advantage", label: "Advantage" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
];

interface HeaderProps {
  onMenuClick?: () => void;
  isMobileNavOpen?: boolean;
}

export default function Header({ onMenuClick, isMobileNavOpen = false }: HeaderProps) {
  const { openCallModal } = useCallModal();

  return (
    <header
      className="sticky top-0 w-full"
      style={{
        zIndex: "var(--z-header)",
        background: "var(--color-glass-bg)",
        backdropFilter: "blur(16px) saturate(140%)",
        borderBottom: "1px solid var(--color-glass-border)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">

        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2 font-semibold text-lg leading-none"
          style={{ color: "var(--color-text-primary)" }}
          aria-label={`${COMPANY_NAME} — home`}
        >
          <Flame
            className="w-6 h-6 shrink-0"
            style={{ color: "var(--color-accent)" }}
            aria-hidden="true"
          />
          <span className="hidden sm:inline">{COMPANY_NAME}</span>
          <span className="sm:hidden">Ironclad H&amp;A</span>
        </a>

        {/* Desktop nav (lg+) */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium transition-colors hover:opacity-80"
              style={{ color: "var(--color-text-secondary)" }}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA (lg+) */}
        <button
          type="button"
          onClick={openCallModal}
          className="
            hidden lg:flex items-center gap-2
            px-5 py-2.5 rounded-full text-sm font-black
            transition-all duration-150
            hover:opacity-90 active:scale-95
          "
          style={{
            background: "var(--color-accent)",
            color: "var(--color-text-on-accent)",
          }}
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          Call Now
        </button>

        {/* Mobile controls (<lg) */}
        <div className="flex lg:hidden items-center gap-2">
          {/* Icon-only phone button — no duplication with sticky bar, just quick access */}
          <button
            type="button"
            onClick={openCallModal}
            aria-label={`Call ${COMPANY_PHONE}`}
            className="
              w-9 h-9 flex items-center justify-center rounded-full
              transition-colors hover:bg-white/10
            "
            style={{ color: "var(--color-accent)" }}
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onMenuClick}
            aria-label={isMobileNavOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileNavOpen}
            aria-controls="mobile-nav"
            className="
              w-9 h-9 flex items-center justify-center rounded-full
              transition-colors hover:bg-white/10
            "
            style={{ color: "var(--color-text-primary)" }}
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

      </div>
    </header>
  );
}
