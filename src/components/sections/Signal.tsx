"use client";

import { COUNTS, STATS } from "@/data/content";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { SlideHead } from "@/components/ui/SlideHead";
import { cx } from "@/lib/utils";

/**
 * Two tiers. The cards say what was built and why it is not obvious; the row
 * underneath is the bare scoreboard. Neither repeats the other.
 */
export function Signal() {
  return (
    <>
      <SlideHead index="02" kicker="Signal" title="What three years actually add up to" />

      <div className="grid gap-2.5 sm:grid-cols-2">
        {STATS.map((s, i) => {
          const word = typeof s.value === "string";
          return (
            <Reveal key={s.label} delay={i * 0.05} y={18}>
              <div className="glass stat-card">
                <span className="stat-head">
                  {/* a word carries no scale of its own, so it is set a size down */}
                  <span className={cx("stat-num", word && "is-word", i === 0 && "accent-text")}>
                    {word ? s.value : <Counter value={s.value as number} suffix={s.suffix} />}
                  </span>
                  <span className="stat-unit">{s.unit}</span>
                </span>
                <span className="stat-label">{s.label}</span>
                <span className="stat-tech">{s.tech}</span>
                <span className="mono-xs mt-2 block text-fg-faint">{s.sub}</span>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.25} y={14}>
        <div className="count-row">
          {COUNTS.map((c) => (
            <div key={c.label} className="count-tile">
              <span className="count-num">{c.value}</span>
              <span className="count-label mono-xs">{c.label}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </>
  );
}
