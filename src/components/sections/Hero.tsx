"use client";

import { useEffect, useRef } from "react";
import { PERSON } from "@/data/content";
import { Magnetic } from "@/components/ui/Magnetic";
import { goToSlide } from "@/lib/slides";
import { prefersReducedMotion } from "@/lib/utils";

/** Fits the wordmark to its container, whatever font actually rendered. */
function useFitName() {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.removeProperty("--name");
      const lines = el.querySelectorAll<HTMLElement>("[data-line] > span");
      const avail = el.clientWidth;
      let worst = 1;
      lines.forEach((l) => {
        if (l.scrollWidth > avail) worst = Math.min(worst, avail / l.scrollWidth);
      });
      if (worst < 1 && lines[0]) {
        const fs = parseFloat(getComputedStyle(lines[0]).fontSize) * worst * 0.985;
        el.style.setProperty("--name", `${fs.toFixed(2)}px`);
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    document.fonts?.ready.then(fit).catch(() => {});
    return () => ro.disconnect();
  }, []);
  return ref;
}

export function Hero({ start }: { start: boolean }) {
  const name = useFitName();
  const reduce = typeof window !== "undefined" && prefersReducedMotion();
  const lit = start || reduce;

  return (
    <div className="flex flex-col justify-center">
      <p className="eyebrow mono-xs">
        <span className="pulse-dot" />
        {PERSON.title} <b>· {PERSON.company}</b> · {PERSON.location}
      </p>

      <h1 ref={name} className="wordmark" data-lit={lit || undefined}>
        <span data-line className="line">
          <span>
            {PERSON.firstName} Abhilash <em className="accent-text not-italic">K</em>
          </span>
        </span>
      </h1>

      <div className="hero-body">
        <p className="lede">
          I build the layer that lets an AI agent <strong className="text-fg">actually do things</strong> —
          intent routing, graph-grounded retrieval, guardrails, and the connector framework underneath all
          three. <span className="text-[var(--accent-2)]">Python and FastAPI in production</span>.
        </p>

        {/* Kept in the text column: out on the right they sat over the planet. */}
        <div className="hero-stats">
          <span className="stat-line">
            <em>3+ years</em> in production
          </span>
          <span className="stat-rule" aria-hidden />
          <span className="stat-line">
            <em>Head of AI</em> at {PERSON.company}
          </span>
        </div>

        <div className="mt-7 flex flex-wrap gap-2.5">
          <Magnetic strength={0.24}>
            <button type="button" onClick={() => goToSlide(3)} className="btn btn-solid">
              See the work <span aria-hidden>→</span>
            </button>
          </Magnetic>
          <Magnetic strength={0.24}>
            <a
              href="https://github.com/AstraKratos/tether"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Read Tether <span aria-hidden>↗</span>
            </a>
          </Magnetic>
          <Magnetic strength={0.24}>
            <a href={`mailto:${PERSON.email}`} className="btn">
              Email me
            </a>
          </Magnetic>
        </div>

        <p className="mono-xs mt-5 text-fg-faint">
          Open to backend &amp; AI roles · remote or Hyderabad
        </p>
      </div>

      <p className="scroll-hint mono-xs">
        <i />
        Scroll — the camera moves with you
      </p>
    </div>
  );
}
