"use client";

import { STATS } from "@/data/content";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { SlideHead } from "@/components/ui/SlideHead";
import { cx } from "@/lib/utils";

export function Signal() {
  return (
    <>
      <SlideHead index="02" kicker="Signal" title="What three years actually add up to" />
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {STATS.map((s, i) => {
          const word = typeof s.value === "string";
          return (
            <Reveal key={s.label} delay={i * 0.05} y={18}>
              <div className="glass stat-card">
                {/* a word carries no scale of its own, so it is set a size down */}
                <span className={cx("stat-num", word && "is-word", i === 0 && "accent-text")}>
                  {word ? s.value : <Counter value={s.value as number} suffix={s.suffix} />}
                </span>
                <span className="stat-label">{s.label}</span>
                <span className="stat-tech">{s.tech}</span>
                <span className="mono-xs mt-2 block text-fg-faint">{s.sub}</span>
              </div>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
