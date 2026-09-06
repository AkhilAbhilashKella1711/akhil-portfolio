"use client";

import { EXPERIENCE } from "@/data/content";
import { BRAND_ICONS } from "@/data/brand-icons";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { CompanyMark } from "@/components/ui/CompanyMark";
import { Reveal } from "@/components/ui/Reveal";
import { SlideHead } from "@/components/ui/SlideHead";

export function Experience() {
  return (
    <>
      <SlideHead index="04" kicker="Experience · 2022 → present" title="Where the work happened" />

      <div className="flex flex-col">
        {EXPERIENCE.map((job, i) => (
          <Reveal key={job.company} as="article" delay={i * 0.08} className="job">
            <div className="job-when mono-xs">
              {job.period.replace("Present", "")}
              {job.period.includes("Present") && <span className="text-[var(--accent-2)]">Present</span>}
              <br />
              {job.location}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-4">
                <CompanyMark
                  letter={job.logo}
                  name={job.company}
                  src={`/logos/${job.company.toLowerCase().replace(/\s+/g, "-")}.svg`}
                  size={48}
                  accent={job.accent}
                />
                <div className="min-w-0">
                  <h3 className="job-role">{job.role}</h3>
                  <p className="mono-xs mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-fg-muted">
                    <b style={{ color: job.accent, fontWeight: 500 }}>{job.company.toUpperCase()}</b>
                    <span>{i === 0 ? "AI agentic automation platform" : "Video & streaming products"}</span>
                  </p>
                </div>
              </div>

              <p className="job-summary">{job.summary}</p>

              <ul className="job-points">
                {job.highlights.slice(0, i === 0 ? 4 : 3).map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <div className="chip-row">
                {job.stack.map((id) => (
                  <span key={id} className="chip">
                    <BrandIcon id={id} label={BRAND_ICONS[id]?.title ?? id} size={13} />
                    {BRAND_ICONS[id]?.title ?? id}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
