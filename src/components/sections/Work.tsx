"use client";

import { useState } from "react";
import { PROJECTS, type Project } from "@/data/content";
import { BRAND_ICONS } from "@/data/brand-icons";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Reveal } from "@/components/ui/Reveal";
import { SlideHead } from "@/components/ui/SlideHead";
import { cx } from "@/lib/utils";

/** Everything a project has to say. Rendered in the side pane on a wide screen,
 *  and inline under its own row on a narrow one — where there is no hover and
 *  no room for two columns, so an accordion is the only honest shape. */
function Detail({ p }: { p: Project }) {
  return (
    <>
      <p className="mono-xs pj-meta">
        {p.kind} · {p.year} · {p.status}
      </p>
      <h3 className="pj-title">{p.name}</h3>
      <p className="pj-detail-text">{p.detail}</p>

      <ul className="pj-bullets">
        {p.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>

      <div className="chip-row mt-4">
        {p.stack.map((id) => (
          <span key={id} className="chip">
            <BrandIcon id={id} label={BRAND_ICONS[id]?.title ?? id} size={13} />
            {BRAND_ICONS[id]?.title ?? id}
          </span>
        ))}
      </div>

      {p.href && (
        <a href={p.href} target="_blank" rel="noopener noreferrer" className="btn mt-5">
          {p.hrefLabel ?? "Open"} <span aria-hidden>↗</span>
        </a>
      )}
    </>
  );
}

/** On a narrow screen the row you tapped becomes an accordion header; bring it
 *  and the panel it just opened into view instead of leaving them below the fold. */
function revealOnTap(el: HTMLElement) {
  if (window.innerWidth >= 900) return;
  requestAnimationFrame(() => {
    el.parentElement?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
}

/**
 * A list you hover and a pane that answers. Nothing reflows as you browse —
 * an accordion on a wide screen would push the next row out from under the
 * cursor. On a narrow screen there is no cursor, so it becomes one.
 */
export function Work() {
  const [at, setAt] = useState(0);

  return (
    <>
      <SlideHead index="06" kicker="Projects · hover or tap one" title="Things I built because they needed to exist" />

      <Reveal>
        <div className="pj">
          <ul className="pj-list">
            {PROJECTS.map((p, i) => (
              <li key={p.id}>
                <button
                  type="button"
                  className={cx("pj-row", i === at && "is-on")}
                  aria-expanded={i === at}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setAt(i)}
                  onFocus={() => setAt(i)}
                  onClick={(e) => {
                    setAt(i);
                    revealOnTap(e.currentTarget);
                  }}
                >
                  <span className="mono-xs pj-kind">{p.kind}</span>
                  <span className="pj-name">{p.name}</span>
                  <span className="pj-blurb">{p.blurb}</span>
                </button>
                <div className="pj-inline">
                  <Detail p={p} />
                </div>
              </li>
            ))}
          </ul>

          <div className="glass pj-detail">
            {PROJECTS.map((p, i) => (
              <div key={p.id} className={cx("pj-pane", i === at && "is-on")} aria-hidden={i !== at}>
                <Detail p={p} />
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </>
  );
}
