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
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M11 51 L29 13" />
        <path d="M29 13 L29 51" />
        <path d="M17.6 40 L29 40" />
        <path d="M29 31 L47 13" />
        <path d="M29 31 L49 51" />
      </g>
    </svg>
  );
}
