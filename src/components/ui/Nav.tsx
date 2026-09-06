"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { NAV, PERSON } from "@/data/content";
import { goToSlide, slideStore } from "@/lib/slides";
import { ThemeToggle } from "./ThemeToggle";
import { Magnetic } from "./Magnetic";
import { Mark } from "@/components/ui/Mark";
import { cx } from "@/lib/utils";

export function Nav() {
  const [active, setActive] = useState("intro");
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    let raf = 0;
    let last = -1;
    const tick = () => {
      const i = slideStore.index;
      if (i !== last) {
        last = i;
        setActive(NAV[i]?.id ?? "intro");
        setSolid(i > 0);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!header.current) return;
    gsap.fromTo(header.current, { yPercent: -110, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1.1, ease: "expo.out", delay: 0.15 });
  }, []);

  const go = (id: string) => {
    setOpen(false);
    goToSlide(NAV.findIndex((n) => n.id === id));
  };

  return (
    <>
      <header
        ref={header}
        className={cx(
          "fixed inset-x-0 top-0 z-[70] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
          solid && "backdrop-blur-xl",
        )}
        style={{
          background: solid ? "color-mix(in srgb, var(--bg) 72%, transparent)" : "transparent",
          borderBottom: solid ? "1px solid var(--line)" : "1px solid transparent",
        }}
      >
        <div className="shell flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
          <button
            onClick={() => go("intro")}
            data-cursor=""
            className="group flex items-center gap-2.5"
            aria-label="Back to top"
          >
            <span className="relative grid h-7 w-7 place-items-center overflow-hidden rounded-[7px] border border-line">
              <span
                className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "linear-gradient(135deg, var(--accent-1), var(--accent-2))" }}
              />
              <Mark className="relative h-4 w-4 transition-colors duration-500 group-hover:text-white" />
            </span>
            <span className="hidden font-mono text-[11px] tracking-[0.14em] text-fg-muted sm:block">
              AKHIL ABHILASH K
            </span>
          </button>

          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Sections">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                data-cursor=""
                className={cx(
                  "relative rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-[0.08em] transition-colors duration-400",
                  active === n.id ? "text-fg" : "text-fg-muted hover:text-fg-soft",
                )}
              >
                {active === n.id && (
                  <span className="absolute inset-0 rounded-full border border-line bg-[var(--surface-2)]" />
                )}
                <span className="relative">{n.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <span className="hidden sm:block">
            <Magnetic strength={0.28}>
              <a
                href={`mailto:${PERSON.email}`}
                data-cursor="Say hi"
                className="group relative inline-flex h-9 items-center overflow-hidden rounded-full border border-line px-4 font-mono text-[11px] tracking-[0.10em]"
              >
                <span
                  className="absolute inset-0 translate-y-full transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
                  style={{ background: "linear-gradient(120deg, var(--accent-1), var(--accent-2))" }}
                />
                <span className="relative transition-colors duration-400 group-hover:text-white">GET IN TOUCH</span>
              </a>
            </Magnetic>
            </span>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
              aria-expanded={open}
              className="grid h-9 w-9 place-items-center rounded-full border border-line md:hidden"
            >
              <span className="relative block h-3 w-4">
                <span className={cx("absolute left-0 h-px w-full bg-fg transition-all duration-400", open ? "top-1.5 rotate-45" : "top-0.5")} />
                <span className={cx("absolute left-0 h-px w-full bg-fg transition-all duration-400", open ? "top-1.5 -rotate-45" : "top-[0.6rem]")} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile sheet */}
      <div
        className={cx(
          "fixed inset-0 z-[69] flex flex-col justify-center px-8 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        style={{ background: "color-mix(in srgb, var(--bg) 96%, transparent)", backdropFilter: "blur(20px)" }}
      >
        {NAV.map((n, i) => (
          <button
            key={n.id}
            onClick={() => go(n.id)}
            className="group flex items-baseline gap-4 border-b border-line py-4 text-left"
            style={{
              transform: open ? "none" : "translateY(22px)",
              opacity: open ? 1 : 0,
              transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.05}s`,
            }}
          >
            <span className="mono-xs text-fg-faint">{n.index}</span>
            <span className="display-sm">{n.label}</span>
          </button>
        ))}

        {/* The desktop bar has a standing CTA; the sheet replaces the whole bar,
            so it needs its own or the call to action disappears on a phone. */}
        <a
          href={`mailto:${PERSON.email}`}
          className="btn btn-solid mt-8 self-start"
          style={{
            transform: open ? "none" : "translateY(22px)",
            opacity: open ? 1 : 0,
            transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${NAV.length * 0.05}s`,
          }}
        >
          Get in touch <span aria-hidden>→</span>
        </a>
      </div>

    </>
  );
}
