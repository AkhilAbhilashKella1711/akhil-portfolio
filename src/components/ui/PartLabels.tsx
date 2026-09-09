"use client";

import { useEffect, useRef } from "react";
import { NAV } from "@/data/content";
import { slideStore } from "@/lib/slides";

/**
 * Names each slide's focus point on the car. Positions come from the
 * scene's projection pass, applied here in a plain rAF loop so the labels
 * stay crisp DOM text rather than pixels in the canvas.
 */
export function PartLabels() {
  const refs = useRef<(HTMLSpanElement | null)[]>([]);
  const slides = NAV.slice(1); // slide 0 is the wide shot

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      slides.forEach((_, i) => {
        const el = refs.current[i];
        const p = slideStore.labels[i];
        if (!el || !p) return;
        if (p.x < -1000) {
          el.style.opacity = "0";
        } else {
          el.style.opacity = "";
          el.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`;
          el.classList.toggle("is-on", p.on);
        }
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [slides]);

  return (
    <div className="planet-labels" aria-hidden>
      {slides.map((n, i) => (
        <span
          key={n.id}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className="planet-label mono-xs"
        >
          <b>{n.index}</b>
          {n.label}
        </span>
      ))}
    </div>
  );
}
