"use client";

import { useState } from "react";
import { BrandIcon } from "./BrandIcon";
import { brandName } from "@/data/brand";
import type { Project } from "@/data/site";

/**
 * One row of the work index. Expands with a grid-template-rows transition
 * rather than max-height, so it animates to the content's real height without
 * a magic number.
 */
export function WorkRow({ project: p, defaultOpen = false }: { project: Project; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <article className={`row rv${open ? " open" : ""}`}>
      <button className="rowbtn" type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="lbl no num">{p.n}</span>
        <span>
          <span className="rowname">
            <span className="h3 t">{p.name}</span>
            <span className="lbl">{p.kind}</span>
          </span>
          <span className="rowblurb">{p.blurb}</span>
        </span>
        <span className="rowmeta">
          <span className="lbl" style={{ color: "var(--ink2)" }}>{p.status}</span>
          <span className="lbl num">{p.year}</span>
        </span>
        <span className="rowplus" />
      </button>

      <div className="exp">
        <div>
          <div className="expin">
            <span className="sp" />
            <div>
              <p className="body" style={{ maxWidth: "56ch" }}>{p.detail}</p>
              <ul className="bul">
                {p.bullets.map((b, i) => <li key={i}><span>{b}</span></li>)}
              </ul>
            </div>
            <div>
              <p className="lbl">Built with</p>
              <div className="chipline">
                {p.stack.map((id) => (
                  <span className="tchip" key={id}>
                    <BrandIcon id={id} label={brandName(id, id)} size={13} />
                    <span>{brandName(id, id)}</span>
                  </span>
                ))}
              </div>
              {p.href ? (
                <a
                  className="ul"
                  style={{ display: "inline-block", marginTop: "1.4rem", textTransform: "none", letterSpacing: ".02em", fontSize: ".78rem" }}
                  href={p.href} target="_blank" rel="noreferrer"
                >
                  {p.hrefLabel} ↗
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
