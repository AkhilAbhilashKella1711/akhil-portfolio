"use client";

import { useId } from "react";

/**
 * The AK ligature: an A and a K sharing one stem. Drawn on a 64-unit grid at a
 * stroke weight that still holds at 16px, which is where a favicon lives.
 *
 * `gradient` paints it in the accent ramp (icon, OG card); without it the mark
 * takes `currentColor`, so the nav can tint it on hover like any other glyph.
 */
export function Mark({ className, gradient = false }: { className?: string; gradient?: boolean }) {
  const raw = useId();
  const id = `mk${raw.replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      {gradient && (
        <defs>
          {/* userSpaceOnUse: the vertical and horizontal strokes have a
              zero-area bounding box, and an objectBoundingBox gradient
              refuses to paint those at all. */}
          <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="10" y1="10" x2="54" y2="54">
            <stop offset="0" stopColor="var(--accent-1)" />
            <stop offset="1" stopColor="var(--accent-2)" />
          </linearGradient>
        </defs>
      )}
      <g
        fill="none"
        stroke={gradient ? `url(#${id})` : "currentColor"}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* the ligature sits in the lower two-thirds so the caret has air */}
        <g strokeWidth="6">
          <path d="M11 54 L29 22" />
          <path d="M29 22 L29 54" />
          <path d="M17.6 44.7 L29 44.7" />
          <path d="M29 37.2 L47 22" />
          <path d="M29 37.2 L49 54" />
        </g>
        {/* caret on the apex — lighter than the letterform, like an accent */}
        <path strokeWidth="5" d="M23 17.5 L29 10.5 L35 17.5" />
      </g>
    </svg>
  );
}
