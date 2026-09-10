"use client";

import { useEffect, useState } from "react";
import { goToSlide, slideStore } from "@/lib/slides";
import { cx } from "@/lib/utils";

/**
 * Up arrow back to the first slide.
 *
 * The deck is a scroller, not a set of pages, so a reader who has flown eight
 * slides out has no browser "back" that returns them to the intro. It stays
 * hidden while the intro is the framed slide — there is nothing to go back to.
 */
export function BackToTop() {
  const [show, setShow] = useState(false);

  // slideStore is written by the deck's rAF loop, not by React state, so poll
  // it the way Nav and SlideIndex do rather than subscribing to a scroll event.
  useEffect(() => {
    let raf = 0;
    let last = -1;
    const tick = () => {
      const i = slideStore.index;
      if (i !== last) {
        last = i;
        setShow(i > 0);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <button
      type="button"
      onClick={() => goToSlide(0)}
      aria-label="Back to the top"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      data-cursor="Top"
      className={cx("to-top", show && "is-on")}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden>
        <path
          d="M12 19V5M12 5l-6 6M12 5l6 6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
