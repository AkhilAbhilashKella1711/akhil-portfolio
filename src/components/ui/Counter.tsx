"use client";

import { useEffect, useRef } from "react";

/**
 * Counts up once, when it first comes into view. An observer rather than a
 * scroll handler, so it still runs for someone who lands on an anchor and
 * never scrolls.
 */
export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const run = () => {
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 1400);
        const eased = 1 - Math.pow(1 - k, 4);
        el.textContent = Math.round(to * eased) + suffix;
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    if (!("IntersectionObserver" in window)) { run(); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { run(); io.disconnect(); } }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [to, suffix]);

  return <span ref={ref}>{`0${suffix}`}</span>;
}
