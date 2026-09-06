"use client";

import { cx } from "@/lib/utils";

/**
 * Typographic company mark. Drop a real SVG at /public/logos/<slug>.svg and pass
 * `src` to swap the monogram for the actual logo — everything else stays put.
 */
export function CompanyMark({
  letter,
  name,
  src,
  size = 56,
  accent = "var(--accent-1)",
  className,
}: {
  letter: string;
  name: string;
  src?: string;
  size?: number;
  accent?: string;
  className?: string;
}) {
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
      {/* The monogram is the floor: a missing logo file simply never paints. */}
      <span
        className="relative font-display leading-none"
        style={{ fontSize: size * 0.46, color: accent }}
      >
        {letter}
      </span>
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          className="absolute inset-[22%] h-[56%] w-[56%] object-contain"
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
        />
      )}
    </span>
  );
}
