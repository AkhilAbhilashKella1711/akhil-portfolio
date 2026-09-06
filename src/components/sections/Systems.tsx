"use client";

import { useCallback, useRef, useState } from "react";
import { SYSTEMS } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SlideHead } from "@/components/ui/SlideHead";

/** The eight systems, on a rail you can push sideways. */
export function Systems() {
  const rail = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);

  const step = () => {
    const card = rail.current?.querySelector<HTMLElement>(".sys-card");
    return card ? card.getBoundingClientRect().width + 14 : 360;
  };

  const nudge = (dir: number) => rail.current?.scrollBy({ left: dir * step(), behavior: "smooth" });

  const onScroll = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    setAt(Math.min(SYSTEMS.length - 1, Math.round(el.scrollLeft / step())));
  }, []);

  return (
    <>
      <SlideHead index="05" kicker="Systems" title="Eight things I built at Wexa AI" />

      <div className="rail-head">
        <span className="mono-xs text-fg-faint">
          <b className="text-[var(--accent-1)]">
            {String(at + 1).padStart(2, "0")}
          </b>{" "}
          / 08
        </span>
        <span className="flex gap-1.5">
          <button type="button" className="rail-btn" onClick={() => nudge(-1)} aria-label="Previous">
            ←
          </button>
          <button type="button" className="rail-btn" onClick={() => nudge(1)} aria-label="Next">
            →
          </button>
        </span>
      </div>

      <Reveal>
        <div ref={rail} onScroll={onScroll} className="sys-rail" data-rail data-lenis-prevent>
          {SYSTEMS.map((s) => (
            <article key={s.no} className="glass sys-card">
              <span className="sys-no mono-xs">
                {s.no} · {s.kind}
                <i />
              </span>
              <h4>{s.title}</h4>
              <p>{s.body}</p>
              <span className="sys-tail mono-xs">{s.tail}</span>
            </article>
          ))}
        </div>
      </Reveal>
    </>
  );
}
