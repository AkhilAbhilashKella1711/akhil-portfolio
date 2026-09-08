import { SectionHead } from "@/components/ui/SectionHead";
import { PROJECTS } from "@/data/site";
import { WorkRow } from "@/components/ui/WorkRow";

export function Work() {
  return (
    <section id="work" className="pad">
      <div className="shell">
        <SectionHead
          no="05"
          label="Selected work"
          note="A graph engine for AI agents, an encrypted session mirror, an autonomous PM, and IEEE-published research."
        />
        <h2 className="h2 stitle">Index of Work</h2>

        <div style={{ marginTop: "2.5rem" }}>
          {PROJECTS.map((p, i) => (
            <WorkRow key={p.name} project={p} defaultOpen={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
