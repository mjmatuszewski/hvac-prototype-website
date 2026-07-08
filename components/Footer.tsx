"use client";

import { useCallModal } from "@/context/CallModalContext";
import {
  COMPANY_NAME,
  COMPANY_TAGLINE,
  COMPANY_PHONE,
  COMPANY_FOUNDED,
  COMPANY_LICENSE_PLACEHOLDER,
} from "@/lib/constants";
import { Flame } from "lucide-react";

export default function Footer() {
  const { openCallModal } = useCallModal();
  const year = new Date().getFullYear();

  return (
    <footer
      className="w-full pt-10 pb-[calc(var(--sticky-bar-height)+2.5rem)] lg:pb-10 px-4 sm:px-6"
      style={{
        background: "var(--color-surface)",
        borderTop: "1px solid var(--color-border)",
      }}
    >
      <div className="mx-auto max-w-6xl flex flex-col items-center gap-4 text-center">

        {/* Brand */}
        <div className="flex items-center gap-2">
          <Flame
            className="w-5 h-5"
            style={{ color: "var(--color-accent)" }}
            aria-hidden="true"
          />
          <span className="font-semibold" style={{ color: "var(--color-text-primary)" }}>
            {COMPANY_NAME}
          </span>
        </div>

        <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
          {COMPANY_TAGLINE}
        </p>

        {/* Phone — opens modal, not a raw tel: link */}
        <button
          type="button"
          onClick={openCallModal}
          className="text-sm font-medium transition-opacity hover:opacity-70"
          style={{ color: "var(--color-accent)" }}
        >
          {COMPANY_PHONE}
        </button>

        {/* License + copyright */}
        <p className="text-xs" style={{ color: "var(--color-text-secondary)" }}>
          {COMPANY_LICENSE_PLACEHOLDER} &nbsp;·&nbsp; Family-owned since {COMPANY_FOUNDED} &nbsp;·&nbsp; &copy; {year} {COMPANY_NAME}
        </p>

      </div>
    </footer>
  );
}
