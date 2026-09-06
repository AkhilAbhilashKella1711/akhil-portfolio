"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { PERSON } from "@/data/content";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * The name arrives broken across two lines, then the tail is pulled up and
 * across to sit beside the first word — the name assembling itself — and only
 * once it is whole does the panel wipe away.
 *
 * The row reserves the second line's height for the whole sequence, so the
 * counter and the progress bar never shift when the two lines become one.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const name = useRef<HTMLHeadingElement>(null);
  const head = useRef<HTMLSpanElement>(null);
  const tail = useRef<HTMLSpanElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      document.body.classList.remove("is-locked");
      setGone(true);
      onDone();
      return;
    }

    document.body.classList.add("is-locked");
    const counter = { n: 0 };

    // Where the tail has to start: one line down, and back to the first word's
    // left edge. Measured rather than guessed — the type is a viewport clamp.
    const a = head.current;
    const b = tail.current;
    if (a && b) {
      gsap.set(b, {
        x: -(b.offsetLeft - a.offsetLeft),
        y: a.getBoundingClientRect().height,
      });
    }

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.classList.remove("is-locked");
        setGone(true);
        onDone();
      },
    });

    tl.to(counter, {
      n: 100,
      duration: 2.2,
      ease: "power2.inOut",
      onUpdate: () => {
        if (num.current) num.current.textContent = String(Math.round(counter.n)).padStart(3, "0");
      },
    }, 0)
      .fromTo(barRef.current, { scaleX: 0 }, { scaleX: 1, duration: 2.2, ease: "power2.inOut" }, 0)
      // the join
      .to(b, { x: 0, y: 0, duration: 1.0, ease: "expo.inOut" }, 0.95)
      // only mask once nothing is hanging below the line any more
      .set(name.current, { overflow: "hidden" }, 2.02)
      .to("[data-pl-word]", { yPercent: -115, duration: 0.85, ease: "expo.inOut", stagger: 0.05 }, 2.05)
      .to("[data-pl-meta]", { opacity: 0, duration: 0.4 }, 2.05)
      .to(root.current, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 1.05,
        ease: "expo.inOut",
      }, 2.35);

    return () => { tl.kill(); document.body.classList.remove("is-locked"); };
  }, [onDone]);

  if (gone) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[120] flex flex-col justify-between bg-bg-deep px-[clamp(1.15rem,5vw,5rem)] py-8"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div data-pl-meta className="flex items-baseline justify-between mono-label">
        <span>{PERSON.location}</span>
        <span>Portfolio · MMXXVI</span>
      </div>

      <div className="pl-row">
        <h1 ref={name} className="display-lg pl-name">
          <span ref={head} data-pl-word>
            Akhil
          </span>
          <span ref={tail} data-pl-word className="font-display italic text-fg-muted">
            Abhilash K
          </span>
        </h1>
        <span ref={num} className="font-mono text-[clamp(2rem,7vw,5.5rem)] leading-none tabular-nums text-fg-faint">
          000
        </span>
      </div>

      <div>
        <div className="h-px w-full bg-line">
          <div ref={barRef} className="h-px origin-left scale-x-0 bg-fg" />
        </div>
        <div data-pl-meta className="mono-label mt-3 flex justify-between">
          <span>Compiling scene</span>
          <span>Founding Engineer · Head of AI</span>
        </div>
      </div>
    </div>
  );
}
