"use client";

import { useEffect, useRef } from "react";
import { NAV } from "@/data/content";
import { beatAt, currentIndex, goToSlide, slideEls, slideStore } from "@/lib/slides";
import { prefersReducedMotion } from "@/lib/utils";
import { cx } from "@/lib/utils";

/**
 * One module per screen. A wheel flick, an arrow key or a nav click flies to
 * the next slide; a slide taller than the viewport scrolls its own content
 * first and only then hands off. The hard part is telling a fresh gesture
 * from trackpad inertia — see `isIntent`.
 */
export function SlideDeck({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    let raf = 0;
    const track = () => {
      slideStore.beat = beatAt();
      slideStore.index = currentIndex();
      raf = requestAnimationFrame(track);
    };
    raf = requestAnimationFrame(track);

    const reduce = prefersReducedMotion();
    let cool = 0;
    let railCool = 0;
    let history: { t: number; m: number }[] = [];
    let accum = 0;
    let accumT = 0;
    let accumDir = 0;

    const isIntent = (dy: number, now: number) => {
      const m = Math.abs(dy);
      const dir = dy > 0 ? 1 : -1;
      history.push({ t: now, m });
      history = history.filter((h) => now - h.t < 220);
      if (dir !== accumDir || now - accumT > 450) {
        accum = 0;
        accumDir = dir;
      }
      accum += m;
      accumT = now;
      if (history.length < 3) return m > 22 || accum > 90;
      const recent = (history[history.length - 1].m + history[history.length - 2].m) / 2;
      let older = 0;
      for (let i = 0; i < history.length - 2; i++) older += history[i].m;
      older /= history.length - 2;
      // accelerating = a new gesture; decaying = the tail of the last one
      return recent > older * 1.15 || accum > 90;
    };

    const onWheel = (e: WheelEvent) => {
      if (reduce) return;
      const dy = e.deltaY;
      if (Math.abs(e.deltaX) > Math.abs(dy)) return;

      const el = e.target instanceof Element ? e.target : null;
      const now = performance.now();

      // A horizontal rail (the systems cards) eats vertical wheel until it
      // reaches its own end. It snaps card-to-card, so nudging it by the raw
      // delta just gets pulled back to the nearest card — step a whole card.
      const rail = el?.closest<HTMLElement>("[data-rail]");
      if (rail) {
        const canR = rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 2;
        const canL = rail.scrollLeft > 0;
        if ((dy > 0 && canR) || (dy < 0 && canL)) {
          e.preventDefault();
          cool = now + 500;
          accum = 0;
          history = [];
          if (now < railCool) return;
          railCool = now + 420;
          const card = rail.firstElementChild;
          const gap = parseFloat(getComputedStyle(rail).columnGap) || 14;
          const step = card ? card.getBoundingClientRect().width + gap : 360;
          rail.scrollBy({ left: dy > 0 ? step : -step, behavior: "smooth" });
          return;
        }
      }

      // A slide taller than the screen scrolls its own content first. We move
      // it by hand: Lenis owns the wheel, so native scrolling never fires here.
      const inner = el?.closest<HTMLElement>("[data-slide-scroll]");
      if (inner) {
        const canDown = inner.scrollTop + inner.clientHeight < inner.scrollHeight - 2;
        const canUp = inner.scrollTop > 0;
        if ((dy > 0 && canDown) || (dy < 0 && canUp)) {
          e.preventDefault();
          inner.scrollTop += dy;
          // Don't let the tail of this gesture fling us onto the next slide.
          cool = now + 220;
          accum = 0;
          history = [];
          return;
        }
      }

      e.preventDefault();
      if (now < cool) return;
      if (!isIntent(dy, now)) return;
      cool = now + 750;
      accum = 0;
      history = [];
      goToSlide(currentIndex() + (dy > 0 ? 1 : -1));
    };

    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
      const down = e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !e.shiftKey);
      const up = e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && e.shiftKey);
      if (!down && !up) return;
      e.preventDefault();

      const inner = slideEls()[currentIndex()]?.querySelector<HTMLElement>("[data-slide-scroll]");
      if (inner) {
        const step = Math.round(inner.clientHeight * 0.8);
        const canDown = inner.scrollTop + inner.clientHeight < inner.scrollHeight - 2;
        const canUp = inner.scrollTop > 0;
        if (down && canDown) {
          inner.scrollBy({ top: step, behavior: "smooth" });
          return;
        }
        if (up && canUp) {
          inner.scrollBy({ top: -step, behavior: "smooth" });
          return;
        }
      }
      goToSlide(currentIndex() + (down ? 1 : -1));
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return <main className="relative z-[2]">{children}</main>;
}

/** A single full-height module. Content scrolls inside it when it overflows. */
/**
 * Two things about a slide's own scroller.
 *
 * `data-more` marks it while content remains below the fold — a tall slide on a
 * phone otherwise looks like it simply ends.
 *
 * And the scroller rewinds once the slide is fully out of view. `goToSlide`
 * already does that for a click, a key or a wheel flick, but a swipe on a phone
 * never goes through it: the page just snaps. Without this, coming back to a
 * slide you had scrolled halfway drops you into its middle.
 */
function useSlideScroll() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const sec = ref.current;
    const sc = sec?.querySelector<HTMLElement>("[data-slide-scroll]");
    if (!sec || !sc) return;

    const sync = () => {
      const more = sc.scrollTop + sc.clientHeight < sc.scrollHeight - 4;
      sec.toggleAttribute("data-more", more);
    };
    sync();

    sc.addEventListener("scroll", sync, { passive: true });
    const ro = new ResizeObserver(sync);
    ro.observe(sc);
    if (sc.firstElementChild) ro.observe(sc.firstElementChild);

    // fully out of the viewport — safe to rewind, and never the slide in view
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && sc.scrollTop !== 0) {
          sc.scrollTop = 0;
          sync();
        }
      },
      { threshold: 0 },
    );
    io.observe(sec);

    return () => {
      sc.removeEventListener("scroll", sync);
      ro.disconnect();
      io.disconnect();
    };
  }, []);
  return ref;
}

export function Slide({
  id,
  children,
  wide = false,
  bleed,
  className,
}: {
  id: string;
  children: React.ReactNode;
  /** Let the content bleed to the right edge (used by the systems rail). */
  wide?: boolean;
  /** Edge-to-edge content pinned to the bottom of the slide, outside the
   *  text column — the hero ticker, which must span the whole viewport. */
  bleed?: React.ReactNode;
  className?: string;
}) {
  const ref = useSlideScroll();

  return (
    <section id={id} ref={ref} className="slide">
      <div className="slide-scroll" data-slide-scroll data-lenis-prevent>
        <div className={cx(wide ? "slide-shell-wide" : "slide-shell", className)}>{children}</div>
      </div>
      {bleed && <div className="slide-bleed">{bleed}</div>}
    </section>
  );
}

/** Right-hand beat index — where you are in the system. */
export function SlideIndex() {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;
    let last = -1;
    const tick = () => {
      const i = slideStore.index;
      if (i !== last) {
        last = i;
        refs.current.forEach((el, k) => el?.setAttribute("aria-current", k === i ? "true" : "false"));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <nav className="slide-index" aria-label="Slides">
      {NAV.map((n, i) => (
        <button
          key={n.id}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          onClick={() => goToSlide(i)}
          aria-label={n.label}
          className="slide-dot"
        >
          <span className="mono-xs">{n.label}</span>
        </button>
      ))}
    </nav>
  );
}
