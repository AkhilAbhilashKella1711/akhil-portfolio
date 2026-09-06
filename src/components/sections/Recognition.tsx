"use client";

import { AWARDS, EDUCATION } from "@/data/content";
import { CompanyMark } from "@/components/ui/CompanyMark";
import { Reveal } from "@/components/ui/Reveal";
import { SlideHead } from "@/components/ui/SlideHead";

export function Recognition() {
  return (
    <>
      <SlideHead index="08" kicker="Recognition" title="Published & recognised" />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
        <Reveal>
          <article className="glass paper">
            <p className="mono-xs text-[var(--accent-1)]">IEEE · publication</p>
            <h3 className="paper-title">
              Facial Landmark-Based Cursor Control and Speech-to-Text System for Paralyzed Individuals
            </h3>
            <p className="paper-body">
              A human–computer interaction system built for people who cannot use their hands: eye-gaze
              tracking and facial landmarks drive the cursor, OpenCV handles real-time eye and face
              detection, facial movement becomes cursor motion and click events, and integrated
              speech-to-text completes the loop.
            </p>
            <p className="mono-xs mt-4 text-fg-faint">
              Accessibility research, carried out during B.Tech at {EDUCATION.school}.
            </p>
          </article>
        </Reveal>

        <div className="flex flex-col gap-2.5">
          {AWARDS.map((a, i) => (
            <Reveal key={a.title} delay={0.06 * (i + 1)} y={16}>
              <article className="glass award">
                <CompanyMark
                  letter={a.org.charAt(0)}
                  name={a.org}
                  src={a.logoSrc ?? `/logos/${a.org.toLowerCase().replace(/\s+/g, "-")}.svg`}
                  mono={a.logoMono}
                  size={42}
                  accent={i === 0 ? "var(--accent-1)" : i === 1 ? "var(--accent-2)" : "var(--accent-3)"}
                />
                <div className="min-w-0">
                  <p className="mono-xs text-[var(--accent-1)]">{a.year}</p>
                  <h4 className="award-title">{a.title}</h4>
                  <p className="award-body">{a.detail}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
