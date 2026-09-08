import { SectionHead } from "@/components/ui/SectionHead";
import { GROUPS } from "@/data/site";
import { StackCell } from "@/components/ui/StackCell";

/** Pad each group to a whole number of six-wide rows so the grid keeps its
 *  ruled edges instead of ending ragged. */
function pad(items: Array<[string | null, string]>) {
  const out: Array<[string | null, string] | null> = [...items];
  while (out.length % 6) out.push(null);
  return out;
}

export function Stack() {
  return (
    <section id="stack" className="pad">
      <div className="shell">
        <SectionHead
          no="04"
          label="Toolkit"
          note="Everything below is something I've shipped with, not something I've read about."
        />
        <h2 className="h2 stitle">The Stack</h2>

        <div style={{ marginTop: "2.5rem" }}>
          {GROUPS.map(([name, note, items], i) => (
            <div className="grp" key={name}>
              <div>
                <div className="sticky">
                  <p className="lbl">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="h4" style={{ marginTop: ".6rem" }}>{name}</h3>
                  <p className="small" style={{ marginTop: ".3rem", fontSize: ".8rem" }}>{note}</p>
                </div>
              </div>
              <div className="rv">
                <div className="cells">
                  {pad(items).map((it, j) =>
                    it ? <StackCell key={j} id={it[0]} label={it[1]} />
                       : <span className="cell blank" key={j} />,
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
