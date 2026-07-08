"use client";

import { useEffect } from "react";

/**
 * Null-rendering client component. On mount it wires an IntersectionObserver
 * to every [data-reveal] element in the document, adding .is-revealed when
 * the element enters the viewport. Optional data-reveal-delay (ms) staggers
 * the transition. CSS in globals.css handles the actual animation and
 * prefers-reduced-motion suppression — this component only adds the class.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const delay = Number(el.dataset.revealDelay ?? "0");
          setTimeout(() => el.classList.add("is-revealed"), delay);
          observer.unobserve(el);
        });
      },
      { threshold: 0.08 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
