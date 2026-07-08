"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { Dialog, DialogPortal, DialogOverlay } from "@/components/ui/dialog";
import { useCallModal } from "@/context/CallModalContext";
import { COMPANY_PHONE, COMPANY_PHONE_HREF } from "@/lib/constants";
import { Flame, X } from "lucide-react";

export default function CallModal() {
  const { isOpen, closeCallModal } = useCallModal();

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) closeCallModal();
      }}
    >
      <DialogPortal>
        {/* Override z-50 default → z-60 per token spec */}
        <DialogOverlay className="!z-[60] bg-black/60" />

        <BaseDialog.Popup
          aria-labelledby="call-modal-title"
          className="
            fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
            z-[61] w-full max-w-sm rounded-[20px] p-8 outline-none
            data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95
            data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95
            duration-300
          "
          style={{
            background: "var(--color-modal-bg)",
            backdropFilter: "blur(16px) saturate(140%)",
            border: "1px solid var(--color-glass-border)",
            boxShadow: "var(--shadow-md)",
          }}
        >
          {/* Brand icon */}
          <div className="flex justify-center mb-6">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center"
              style={{ background: "var(--color-accent)" }}
            >
              <Flame
                className="w-7 h-7"
                style={{ color: "var(--color-text-on-accent)" }}
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Title */}
          <BaseDialog.Title
            id="call-modal-title"
            className="text-center text-xl font-semibold mb-1"
            style={{ color: "var(--color-text-primary)" }}
          >
            Call Ironclad Now
          </BaseDialog.Title>

          {/* Phone number */}
          <div className="flex justify-center my-6">
            <a
              href={COMPANY_PHONE_HREF}
              className="text-3xl font-bold tracking-tight transition-opacity hover:opacity-80"
              style={{
                color: "var(--color-accent)",
              }}
            >
              {COMPANY_PHONE}
            </a>
          </div>

          {/* Subline */}
          <p
            className="text-center text-sm"
            style={{ color: "var(--color-text-secondary)" }}
          >
            Mon–Sat, 7 AM–7 PM.
          </p>

          {/* Close button */}
          <BaseDialog.Close
            aria-label="Close"
            type="button"
            className="
              absolute top-3 right-3 w-8 h-8
              flex items-center justify-center rounded-full
              transition-colors hover:bg-white/10
            "
            style={{ color: "var(--color-text-secondary)" }}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </BaseDialog.Close>
        </BaseDialog.Popup>
      </DialogPortal>
    </Dialog>
  );
}
