"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * Reveals anything carrying `.rv` as it enters the viewport. One observer for
 * the whole page rather than a wrapper component per element, so the markup
 * stays flat and the sections stay server-renderable.
 */
export function Reveal() {
  useEffect(() => {
    const all = Array.from(document.querySelectorAll<HTMLElement>(".rv"));
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      all.forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );

    all.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 5) * 0.05}s`;
      io.observe(el);
    });

    // A backstop: if anything never intersects (a collapsed container, a
    // browser that mis-reports), the page must not be left with holes in it.
    const t = setTimeout(() => all.forEach((el) => el.classList.add("in")), 3000);

    return () => { clearTimeout(t); io.disconnect(); };
  }, []);

  return null;
}
