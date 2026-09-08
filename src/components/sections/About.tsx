import { SectionHead } from "@/components/ui/SectionHead";
import { Counter } from "@/components/ui/Counter";
import { Manifesto } from "@/components/ui/Manifesto";
import { FIGURES } from "@/data/site";

export function About() {
  return (
    <section id="about" className="pad">
      <div className="shell">
        <SectionHead
          no="01"
          label="Act I · The Engineer"
          note="Backend architecture, agentic AI, and the infrastructure underneath it."
        />

        <div className="two stitle">
          <div>
            <h2 className="h2" style={{ maxWidth: "15ch" }}>
              Most AI demos fall apart the moment they{" "}
              <span className="it" style={{ fontWeight: 400 }}>meet production.</span>
            </h2>
            <Manifesto>
              My work lives in that gap — turning proofs of concept into systems that hold.
            </Manifesto>
            <p className="lede" style={{ marginTop: "2rem" }}>
              Graph-modelled context, guarded tool calls, observable agent runs, and backends that
              stay fast when the workflow gets messy. Three years of it, most recently as the
              founding engineer who owns the AI layer of a product company.
            </p>
          </div>

          <div className="rv">
            <p className="lbl" style={{ marginBottom: "1rem" }}>Profile</p>
            <dl className="deflist">
              <div><dt className="small">Based in</dt><dd>Hyderabad, India</dd></div>
              <div><dt className="small">Role</dt><dd>SDE I · Founding Engineer</dd></div>
              <div><dt className="small">Leads</dt><dd>Team AI — 8 engineers</dd></div>
              <div><dt className="small">Focus</dt><dd>Agentic AI · Backend</dd></div>
              <div><dt className="small">Education</dt><dd>B.Tech CSE, GMRIT</dd></div>
            </dl>
          </div>
        </div>

        <div className="figures">
          {FIGURES.map(([v, sfx, k, sub]) => (
            <div className="fig rv" key={k}>
              <div className="v"><Counter to={v} suffix={sfx} /></div>
              <p className="k">{k}</p>
              <p className="lbl s" style={{ textTransform: "none", letterSpacing: ".06em" }}>{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
