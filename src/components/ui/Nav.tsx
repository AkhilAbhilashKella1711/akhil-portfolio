"use client";

import { useEffect, useState } from "react";
import { NAV } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";
import { EMAIL } from "@/data/site-meta";

/**
 * The fixed header: a section index that tracks scroll position, a theme
 * toggle, and a full-screen sheet under 920px.
 */
export function Nav() {
  const [solid, setSolid] = useState(false);
  const [current, setCurrent] = useState("hero");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 30);

      const mid = y + window.innerHeight * 0.42;
      let cur = "hero";
      for (const [id] of NAV) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + y;
        if (mid >= top && mid < top + el.offsetHeight) cur = id;
      }
      // The Act II interlude sits between Stack and Work; count it as Work
      // so the index never blanks out while it is on screen.
      const act = document.getElementById("act");
      if (act) {
        const top = act.getBoundingClientRect().top + y;
        if (mid >= top && mid < top + act.offsetHeight) cur = "work";
      }
      setCurrent(cur);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("locked", open);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.classList.remove("locked"); };
  }, [open]);

  return (
    <>
      <header id="hdr" className={solid ? "solid" : undefined}>
        <div className="shell bar">
          <a className="sig" href="#hero">
            <span className="m">AK</span>
            <span className="n">Akhil Abhilash K</span>
          </a>

          <nav className="ix" aria-label="Sections">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={current === id ? "on" : undefined}>
                {label}
              </a>
            ))}
          </nav>

          <div className="hactions">
            <ThemeToggle />
            <a className="ul" href={`mailto:${EMAIL}`}>Email</a>
            <button
              className="menub" type="button" aria-label="Open menu"
              aria-expanded={open} onClick={() => setOpen((o) => !o)}
            >
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      <div className={`sheet${open ? " open" : ""}`} hidden={!open}>
        <nav className="sheetnav" aria-label="Sections">
          {NAV.map(([id, label], i) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              <i>{String(i + 1).padStart(2, "0")}</i>
              {label}
            </a>
          ))}
        </nav>
        <div className="sheetfoot">
          <a className="ul" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a className="ul" href="https://github.com/AkhilAbhilashKella1711" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a className="ul" href="https://www.linkedin.com/in/kella-akhil-abhilash/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      </div>
    </>
  );
}
