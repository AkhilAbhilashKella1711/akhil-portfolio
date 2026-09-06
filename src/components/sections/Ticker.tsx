"use client";

import { TICKER } from "@/data/content";
import { BRAND_ICONS } from "@/data/brand-icons";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Marquee } from "@/components/ui/Marquee";

export function Ticker() {
  return (
    <div className="relative z-10 border-y border-line bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] py-5 backdrop-blur-sm">
      <Marquee speed={46}>
        {TICKER.map((id, i) => (
          <div key={`${id}-${i}`} className="group flex shrink-0 items-center gap-3 px-7">
            <BrandIcon
              id={id}
              label={BRAND_ICONS[id]?.title ?? id}
              size={19}
              className="text-fg-faint transition-colors duration-500 group-hover:text-[var(--accent-1)]"
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted transition-colors duration-500 group-hover:text-fg">
              {BRAND_ICONS[id]?.title ?? id}
            </span>
            <span className="ml-4 h-1 w-1 rounded-full bg-line" />
          </div>
        ))}
      </Marquee>
    </div>
  );
}
