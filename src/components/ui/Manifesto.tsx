"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * The manifesto line lights word by word as it scrolls through the reading
 * band — each word is its own span so the fill tracks scroll progress rather
 * than animating on a timer.
 */
export function Manifesto({ children }: { children: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("span"));
    if (prefersReducedMotion()) { words.forEach((w) => w.classList.add("lit")); return; }

    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const k = Math.max(0, Math.min(1, (window.innerHeight * 0.8 - r.top) / Math.max(1, r.height * 0.8)));
      words.forEach((w, i) => w.classList.toggle("lit", i / words.length <= k));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <p
      ref={ref}
      className="quote"
      style={{ marginTop: "2.6rem", maxWidth: "36ch", fontWeight: 400, letterSpacing: "-.018em" }}
    >
      {children.split(" ").map((w, i) => (
        <span className="dim" key={i}>{w}{i < children.split(" ").length - 1 ? " " : ""}</span>
      ))}
    </p>
  );
}
