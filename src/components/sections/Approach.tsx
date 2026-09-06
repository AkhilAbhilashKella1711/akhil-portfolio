"use client";

import { EDUCATION, PERSON } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SlideHead } from "@/components/ui/SlideHead";

const FACTS: { k: string; v: React.ReactNode }[] = [
  { k: "Now", v: <><b>SDE I &amp; Founding Engineer</b> — Wexa AI, Hyderabad</> },
  { k: "Leads", v: <>Team AI — <b>8 engineers</b>, agentic and GenAI capability across the portfolio</> },
  { k: "Depth", v: <>Python · FastAPI · microservices · async workers · <b>graph + vector data</b></> },
  { k: "Degree", v: <>{EDUCATION.degree.replace("B.Tech, ", "B.Tech ")}, {EDUCATION.school} — <b>{EDUCATION.score}</b></> },
  { k: "Also", v: <>Founding engineer at <b>CodeMesh</b>; ships side systems under <b>AstraKratos</b></> },
  { k: "Open to", v: <span className="text-[var(--accent-2)]">Backend &amp; AI engineering roles — remote or {PERSON.location.split(",")[0]}</span> },
];

export function Approach() {
  return (
    <>
      <SlideHead
        index="03"
        kicker="Approach"
        title="Demos are easy. Production is the job."
        note="The distance between a model producing a plausible plan and a system that executes it against live tools, safely, at scale."
      />

      <div className="grid gap-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:items-start">
        <Reveal>
          <p className="pull-quote">
            An agent you can&rsquo;t observe is an agent you <em className="text-[var(--accent-2)]">can&rsquo;t fix</em>.
          </p>
          <div className="prose-block">
            <p>
              I joined <strong>Wexa AI</strong> as a founding engineer in January 2024 and now lead its AI
              team. Most of my work sits at the seam that decides whether an agent product is real — and that
              seam is mostly unglamorous.
            </p>
            <p>
              It&rsquo;s a connector framework that resolves intent to the right action without hard-coding every
              integration. It&rsquo;s hybrid retrieval — <strong>Vector RAG for semantics, Graph RAG for
              relationships</strong> — because grounding fails differently in each. It&rsquo;s guardrails on action
              selection and connector execution, so a bad call degrades instead of detonating. And it&rsquo;s
              Grafana and Langfuse traces, because you cannot debug what you cannot see.
            </p>
            <p>
              I&rsquo;ve taken more than one proof-of-concept from a notebook to a production module, and written
              the standards and reviews that let eight other engineers do the same. Before AI, I was debugging
              Elasticsearch clusters and building real-time video interfaces in React — which is why I still
              care what happens on the other side of the API.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <dl className="glass fact-card">
            {FACTS.map((f) => (
              <div key={f.k} className="fact-row">
                <dt className="mono-xs text-fg-faint">{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </>
  );
}
