"use client";

import { useEffect } from "react";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { useCallModal } from "@/context/CallModalContext";
import { COMPANY_NAME, COMPANY_PHONE } from "@/lib/constants";
import { Flame, Phone, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#services",     label: "Services" },
  { href: "#advantage",    label: "Advantage" },
  { href: "#reviews",      label: "Reviews" },
  { href: "#faq",          label: "FAQ" },
  { href: "#service-area", label: "Service Area" },
];

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileNav({ open, onClose }: MobileNavProps) {
  const { isOpen: modalIsOpen, openCallModal } = useCallModal();

  // Auto-close drawer when the call modal opens
  useEffect(() => {
    if (modalIsOpen) onClose();
  }, [modalIsOpen, onClose]);

  const handleCallClick = () => {
    onClose();
    openCallModal();
  };

  return (
    <Sheet
      open={open}
      onOpenChange={(o) => { if (!o) onClose(); }}
    >
      <SheetContent
        id="mobile-nav"
        side="right"
        showCloseButton={false}
        className="w-[300px] sm:w-[340px] flex flex-col gap-0 p-0 border-l-0"
        style={{
          background: "var(--color-surface)",
          borderLeft: "1px solid var(--color-glass-border)",
          zIndex: "var(--z-drawer)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{ borderBottom: "1px solid var(--color-border)" }}
        >
          <div className="flex items-center gap-2">
            <Flame
              className="w-5 h-5"
              style={{ color: "var(--color-accent)" }}
              aria-hidden="true"
            />
            <span className="font-semibold text-sm" style={{ color: "var(--color-text-primary)" }}>
              {COMPANY_NAME}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="w-8 h-8 flex items-center justify-center rounded-full transition-colors hover:bg-white/10"
            style={{ color: "var(--color-text-secondary)" }}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Nav links */}
        <nav aria-label="Mobile navigation" className="flex-1 px-4 py-6">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={onClose}
                  className="block w-full px-4 py-3 rounded-xl text-sm font-medium transition-colors hover:bg-white/8"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer CTA */}
        <div className="px-4 pb-8">
          <button
            type="button"
            onClick={handleCallClick}
            className="
              w-full flex items-center justify-center gap-3
              py-4 rounded-full
              text-base font-semibold
              transition-all active:scale-95
            "
            style={{
              background: "var(--color-accent)",
              color: "var(--color-text-on-accent)",
            }}
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
            Call Now — {COMPANY_PHONE}
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
