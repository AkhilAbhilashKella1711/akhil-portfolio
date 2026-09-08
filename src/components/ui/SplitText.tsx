"use client";

import { useEffect, useRef } from "react";

/**
 * Per-character mask reveal. Each letter is its own overflow-hidden box, so
 * the glyphs rise out of the line rather than fading in place.
 */
export function SplitText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const glyphs = Array.from(el.querySelectorAll<HTMLElement>(".mask > i"));
    glyphs.forEach((g, i) => { g.style.transitionDelay = `${0.1 + i * 0.028}s`; });
    const t = setTimeout(() => el.closest("#name")?.classList.add("lit"), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <span ref={ref} style={{ display: "block" }}>
      {text.split("").map((c, i) => (
        <span className="mask" key={i}>
          <i>{c === " " ? " " : c}</i>
        </span>
      ))}
    </span>
  );
}
