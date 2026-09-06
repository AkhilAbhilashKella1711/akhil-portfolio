"use client";

import { useState } from "react";
import { AWARDS, type Award } from "@/data/content";
import { CompanyMark } from "@/components/ui/CompanyMark";
import { Reveal } from "@/components/ui/Reveal";
import { SlideHead } from "@/components/ui/SlideHead";
import { cx } from "@/lib/utils";

const ACCENTS = ["var(--accent-1)", "var(--accent-2)", "var(--accent-3)"];

const markSrc = (a: Award) => a.logoSrc ?? `/logos/${a.org.toLowerCase().replace(/\s+/g, "-")}.svg`;

function Detail({ a, i }: { a: Award; i: number }) {
  return (
    <>
      <div className="rec-head">
        <CompanyMark
          letter={a.org.charAt(0)}
          name={a.org}
          src={markSrc(a)}
          mono={a.logoMono}
          size={40}
          accent={ACCENTS[i % ACCENTS.length]}
        />
        <p className="mono-xs pj-meta">
          {a.org} · {a.kind} · {a.year}
        </p>
      </div>

      <h3 className="pj-title rec-title">{a.fullTitle ?? a.title}</h3>
      <p className="pj-detail-text">{a.long}</p>

      <ul className="pj-bullets">
        {a.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>

      {a.note && <p className="mono-xs mt-5 text-fg-faint">{a.note}</p>}

      {a.href && (
        <a href={a.href} target="_blank" rel="noopener noreferrer" className="btn mt-5">
          {a.hrefLabel ?? "Open"} <span aria-hidden>↗</span>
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
 * Same shape as the Work slide: a list you hover and a pane that answers, and
 * an accordion once the screen is too narrow for two columns.
 */
export function Recognition() {
  const [at, setAt] = useState(0);

  return (
    <>
      <SlideHead index="08" kicker="Recognition · hover or tap one" title="Published & recognised" />

      <Reveal>
        <div className="pj">
          <ul className="pj-list">
            {AWARDS.map((a, i) => (
              <li key={a.title}>
                <button
                  type="button"
                  className={cx("pj-row rec-row", i === at && "is-on")}
                  aria-expanded={i === at}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setAt(i)}
                  onFocus={() => setAt(i)}
                  onClick={(e) => {
                    setAt(i);
                    revealOnTap(e.currentTarget);
                  }}
                >
                  <CompanyMark
                    letter={a.org.charAt(0)}
                    name={a.org}
                    src={markSrc(a)}
                    mono={a.logoMono}
                    size={34}
                    accent={ACCENTS[i % ACCENTS.length]}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="mono-xs pj-kind">
                      {a.year} · {a.kind}
                    </span>
                    <span className="pj-name">{a.title}</span>
                    <span className="pj-blurb">{a.detail}</span>
                  </span>
                </button>
                <div className="pj-inline">
                  <Detail a={a} i={i} />
                </div>
              </li>
            ))}
          </ul>

          <div className="glass pj-detail">
            {AWARDS.map((a, i) => (
              <div key={a.title} className={cx("pj-pane", i === at && "is-on")} aria-hidden={i !== at}>
                <Detail a={a} i={i} />
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </>
  );
}
