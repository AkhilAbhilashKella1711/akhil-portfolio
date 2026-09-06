"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * Infinite marquee whose speed and direction bend with scroll velocity.
 */
export function Marquee({
  children,
  speed = 42,
  reverse = false,
  className,
}: {
  children: React.ReactNode;
  speed?: number;
  reverse?: boolean;
  className?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    if (prefersReducedMotion()) return;

    const half = el.scrollWidth / 2;
    if (!half) return;

    const dir = reverse ? 1 : -1;
    const tween = gsap.fromTo(
      el,
      { x: reverse ? -half : 0 },
      { x: reverse ? 0 : -half, duration: half / speed, ease: "none", repeat: -1 },
    );

    let last = 0;
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const v = self.getVelocity();
        const t = gsap.utils.clamp(0.55, 5.5, 1 + Math.abs(v) / 1400);
        gsap.to(tween, { timeScale: t, duration: 0.4, overwrite: true });
        if (Math.abs(v) > 30) last = v;
        gsap.to(el, { skewX: gsap.utils.clamp(-7, 7, -last / 900) * dir, duration: 0.5, overwrite: "auto" });
      },
      onScrubComplete: () => gsap.to(el, { skewX: 0, duration: 0.6 }),
    });

    return () => { tween.kill(); st.kill(); };
  }, [speed, reverse]);

  return (
    <div ref={wrap} className={className} style={{ overflow: "hidden" }}>
      <div ref={track} className="marquee-track">
        {children}
        {children}
      </div>
    </div>
  );
}
