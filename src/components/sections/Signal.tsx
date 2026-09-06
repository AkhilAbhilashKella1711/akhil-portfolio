"use client";

import { STATS } from "@/data/content";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { SlideHead } from "@/components/ui/SlideHead";

const EXTRA = [
  { value: 1296, suffix: "", label: "Contributions in the last year", sub: "1,269 in private repos" },
  { value: 7, suffix: "+", label: "LLM providers behind one interface", sub: "OpenAI → Bedrock → Groq" },
];

export function Signal() {
  const cards = [...STATS.slice(0, 3), ...EXTRA, STATS[3]];

  return (
    <>
      <SlideHead index="02" kicker="Signal" title="What three years actually add up to" />
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.05} y={18}>
            <div className="glass stat-card">
              <span className={`stat-num ${i === 2 ? "accent-text" : ""}`}>
                <Counter value={s.value} suffix={s.suffix} />
              </span>
              <span className="stat-label">{s.label}</span>
              <span className="mono-xs mt-2 block text-fg-faint">{s.sub}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
