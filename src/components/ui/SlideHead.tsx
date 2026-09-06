"use client";

import { Reveal, RevealText } from "./Reveal";

export function SlideHead({
  index,
  kicker,
  title,
  note,
}: {
  index: string;
  kicker: string;
  title: string;
  note?: string;
}) {
  return (
    <header className="slide-head">
      <p className="kicker mono-xs">
        <b>{index}</b>
        <span className="rule" />
        {kicker}
      </p>
      <h2 className="slide-title">
        <RevealText text={title} start="top 95%" />
      </h2>
      {note && (
        <Reveal delay={0.1}>
          <p className="max-w-[56ch] text-sm leading-relaxed text-fg-muted">{note}</p>
        </Reveal>
      )}
    </header>
  );
}
