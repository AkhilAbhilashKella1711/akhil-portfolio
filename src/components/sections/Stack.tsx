"use client";

import { STACK } from "@/data/content";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Reveal } from "@/components/ui/Reveal";
import { cx } from "@/lib/utils";
import { SlideHead } from "@/components/ui/SlideHead";

export function Stack() {
  return (
    <>
      <SlideHead index="07" kicker="Stack · gradient ring = daily driver" title="Tools I've shipped with" />

      <div className="stack-table">
        {STACK.map((group, i) => (
          <Reveal key={group.name} delay={i * 0.05} y={16} className="stack-row">
            <div>
              <p className="mono-xs text-fg-faint">{group.name}</p>
              <p className="mono-xs mt-1 text-fg-faint/70">{group.note}</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((it) => (
                <span key={it.label} className={cx("tg", it.key && "is-key")}>
                  <BrandIcon id={it.id} label={it.label} size={13} />
                  {it.label}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
