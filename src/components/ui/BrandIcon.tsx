"use client";

import { BRAND_ICONS } from "@/data/brand-icons";
import { cx } from "@/lib/utils";

type Props = {
  id?: string;
  label: string;
  size?: number;
  className?: string;
  /** Paint with the brand's own colour instead of currentColor */
  brandColor?: boolean;
  title?: boolean;
};

/**
 * Renders an official brand mark when we have one, otherwise a typographic
 * chip so the grid never shows a hole. Drop a custom SVG into /public/logos
 * and extend BRAND_ICONS to override.
 */
export function BrandIcon({ id, label, size = 22, className, brandColor = false }: Props) {
  const icon = id ? BRAND_ICONS[id] : undefined;

  if (!icon) {
    // Neutral geometric mark — reads as part of the set rather than a gap.
    return (
      <svg
        role="img"
        aria-label={label}
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      >
        <path d="M12 2.6 20.6 7.3v9.4L12 21.4 3.4 16.7V7.3z" opacity="0.55" />
        <circle cx="12" cy="12" r="2.9" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      style={brandColor ? { color: icon.hex } : undefined}
      fill="currentColor"
    >
      <path d={icon.path} />
    </svg>
  );
}
