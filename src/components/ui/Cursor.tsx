"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { isCoarsePointer, prefersReducedMotion } from "@/lib/utils";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isCoarsePointer() || prefersReducedMotion()) return;
    const d = dot.current, r = ring.current, l = label.current;
    if (!d || !r || !l) return;

    gsap.set([d, r], { xPercent: -50, yPercent: -50, opacity: 0 });

    const dx = gsap.quickTo(d, "x", { duration: 0.10, ease: "power3" });
    const dy = gsap.quickTo(d, "y", { duration: 0.10, ease: "power3" });
    const rx = gsap.quickTo(r, "x", { duration: 0.55, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.55, ease: "power3" });

    let shown = false;
    const move = (e: MouseEvent) => {
      if (!shown) { gsap.to([d, r], { opacity: 1, duration: 0.3 }); shown = true; }
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
    };

    const over = (e: MouseEvent) => {
      const t = (e.target as HTMLElement)?.closest<HTMLElement>("[data-cursor]");
      if (t) {
        const text = t.dataset.cursor || "";
        gsap.to(r, { width: text ? 76 : 58, height: text ? 76 : 58, duration: 0.4, ease: "expo.out" });
        gsap.to(d, { opacity: text ? 0 : 1, duration: 0.2 });
        l.textContent = text;
        gsap.to(l, { opacity: text ? 1 : 0, duration: 0.25 });
      } else {
        gsap.to(r, { width: 40, height: 40, duration: 0.4, ease: "expo.out" });
        gsap.to(d, { opacity: 1, duration: 0.2 });
        gsap.to(l, { opacity: 0, duration: 0.2 });
      }
    };

    const down = () => gsap.to(r, { scale: 0.82, duration: 0.2 });
    const up = () => gsap.to(r, { scale: 1, duration: 0.35 });
    const leave = () => { gsap.to([d, r], { opacity: 0, duration: 0.25 }); shown = false; };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <>
      <div ref={dot} className="cursor-dot" aria-hidden />
      <div ref={ring} className="cursor-ring grid place-items-center" aria-hidden>
        <span
          ref={label}
          className="font-mono text-[9px] uppercase tracking-[0.16em] text-white opacity-0 whitespace-nowrap"
        />
      </div>
    </>
  );
}
