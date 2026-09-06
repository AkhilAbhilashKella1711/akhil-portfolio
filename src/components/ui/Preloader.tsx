"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { PERSON } from "@/data/content";
import { prefersReducedMotion } from "@/lib/utils";

export function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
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

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.classList.remove("is-locked");
        setGone(true);
        onDone();
      },
    });

    tl.to(counter, {
      n: 100,
      duration: 1.9,
      ease: "power2.inOut",
      onUpdate: () => {
        if (num.current) num.current.textContent = String(Math.round(counter.n)).padStart(3, "0");
      },
    }, 0)
      .fromTo(barRef.current, { scaleX: 0 }, { scaleX: 1, duration: 1.9, ease: "power2.inOut" }, 0)
      .to("[data-pl-word]", { yPercent: -110, duration: 0.85, ease: "expo.inOut", stagger: 0.05 }, 1.75)
      .to("[data-pl-meta]", { opacity: 0, duration: 0.4 }, 1.75)
      .to(root.current, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 1.05,
        ease: "expo.inOut",
      }, 2.05);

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

      <div className="flex items-end justify-between gap-6">
        <h1 className="display-lg overflow-hidden">
          <span data-pl-word className="block">Akhil</span>
          <span data-pl-word className="block font-display italic text-fg-muted">Abhilash K</span>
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
