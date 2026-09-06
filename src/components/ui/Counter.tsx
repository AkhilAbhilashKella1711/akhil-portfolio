"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

/** Four-figure counts read as money without a separator — 4394 vs 4,394. */
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) { el.textContent = `${fmt(value)}${suffix}`; return; }

    const obj = { n: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        n: value,
        duration: 1.9,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate: () => { el.textContent = `${fmt(obj.n)}${suffix}`; },
      });
    });
    return () => ctx.revert();
  }, [value, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}
