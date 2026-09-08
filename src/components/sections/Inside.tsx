import { SectionHead } from "@/components/ui/SectionHead";
import { STEPS } from "@/data/site";

/** A bar between pipes is set in italic — the one bit of emphasis the copy needs. */
function Body({ text }: { text: string }) {
  const parts = text.split("|");
  return (
    <p className="body">
      {parts.map((p, i) => (i % 2 ? <span className="it" key={i}>{p}</span> : p))}
    </p>
  );
}

export function Inside() {
  return (
    <section id="inside" className="pad">
      <div className="shell">
        <SectionHead
          no="02"
          label="Inside the work"
          note="What actually happens between someone asking for something and the system doing it."
        />
        <h2 className="h2 stitle" style={{ maxWidth: "18ch" }}>
          How a goal becomes <span className="it" style={{ fontWeight: 400 }}>an action</span>
        </h2>

        <div className="scrolly">
          <div className="stagecol">
            {/* The agent moves here and walks the pipeline as the steps scroll. */}
            <figure className="plate stage" id="stage2">
              <figcaption className="cap">
                <span className="lbl" id="stagecap">Fig. 02.1 — Intent</span>
                <span className="lbl num" id="stagenum">01 / 05</span>
              </figcaption>
            </figure>
          </div>

          <ol className="steps">
            {STEPS.map((s, i) => (
              <li className="step" data-i={i} key={s.n}>
                <p className="lbl sn">{s.n}</p>
                <h3 className="h3">{s.title}</h3>
                <Body text={s.body} />
                <p className="tech lbl">{s.tech}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
