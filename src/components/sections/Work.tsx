"use client";

import { useState } from "react";
import { PROJECTS } from "@/data/content";
import { BRAND_ICONS } from "@/data/brand-icons";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Reveal } from "@/components/ui/Reveal";
import { SlideHead } from "@/components/ui/SlideHead";
import { cx } from "@/lib/utils";

/**
 * A list you hover and a pane that answers. Nothing reflows as you browse —
 * an accordion here would push the next row out from under the cursor.
 */
export function Work() {
  const [at, setAt] = useState(0);

  return (
    <>
      <SlideHead index="06" kicker="Projects · hover a project" title="Things I built because they needed to exist" />

      <Reveal>
        <div className="pj">
          <ul className="pj-list">
            {PROJECTS.map((p, i) => (
              <li key={p.id}>
                <button
                  type="button"
                  className={cx("pj-row", i === at && "is-on")}
                  onPointerEnter={() => setAt(i)}
                  onFocus={() => setAt(i)}
                  onClick={() => setAt(i)}
                >
                  <span className="mono-xs pj-kind">{p.kind}</span>
                  <span className="pj-name">{p.name}</span>
                  <span className="pj-blurb">{p.blurb}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="glass pj-detail">
            {PROJECTS.map((p, i) => (
              <div key={p.id} className={cx("pj-pane", i === at && "is-on")} aria-hidden={i !== at}>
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
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </>
  );
}
