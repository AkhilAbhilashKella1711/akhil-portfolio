"use client";

import { useState } from "react";
import { cx } from "@/lib/utils";

/**
 * Company mark. When `src` points at a real logo that logo IS the mark — the
 * monogram is only a fallback for entries that have no artwork yet (or whose
 * file 404s), so the two can never stack. The old version faded the monogram
 * out on the image's `load` event, which never fires on a statically exported
 * page: the browser has already finished the request by the time React
 * hydrates and attaches the handler, so the letter stayed behind the logo.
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
  const [failed, setFailed] = useState(false);
  const showLogo = Boolean(src) && !failed;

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
      {!showLogo && (
        <span
          className="relative font-display leading-none"
          style={{ fontSize: size * 0.46, color: accent }}
        >
          {letter}
        </span>
      )}
      {showLogo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          className={cx("absolute inset-[14%] h-[72%] w-[72%] object-contain", mono && "logo-mono")}
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}
