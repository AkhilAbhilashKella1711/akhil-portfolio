"use client";

import { useState } from "react";
import { cx } from "@/lib/utils";

/**
 * Typographic company mark. Drop a real SVG at /public/logos/<slug>.svg and pass
 * `src` to swap the monogram for the actual logo — everything else stays put.
 */
export function CompanyMark({
  letter,
  name,
  src,
  mono = false,
  size = 56,
  accent = "var(--accent-1)",
  className,
}: {
  letter: string;
  name: string;
  src?: string;
  /** White single-colour artwork — inverted so it reads on a light ground. */
  mono?: boolean;
  size?: number;
  accent?: string;
  className?: string;
}) {
  // The monogram is the floor. Once a real logo paints, it steps aside so the
  // two never stack.
  const [painted, setPainted] = useState(false);

  return (
    <span
      className={cx(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-[14px] border border-line",
        className,
      )}
      style={{ width: size, height: size }}
      aria-label={name}
    >
      <span
        className="absolute inset-0 opacity-[0.14]"
        style={{ background: `radial-gradient(120% 120% at 25% 15%, ${accent}, transparent 62%)` }}
      />
      <span
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />
      {!painted && (
        <span
          className="relative font-display leading-none"
          style={{ fontSize: size * 0.46, color: accent }}
        >
          {letter}
        </span>
      )}
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          className={cx("absolute inset-[16%] h-[68%] w-[68%] object-contain", mono && "logo-mono")}
          onLoad={() => setPainted(true)}
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
            setPainted(false);
          }}
        />
      )}
    </span>
  );
}
