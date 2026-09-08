import { SectionHead } from "@/components/ui/SectionHead";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { brandName } from "@/data/brand";
import { XP } from "@/data/site";

export function Experience() {
  return (
    <section id="experience" className="pad">
      <div className="shell">
        <SectionHead
          no="03"
          label="Trajectory"
          note="From building interfaces to owning the AI layer of a product company."
        />
        <h2 className="h2 stitle">Experience</h2>

        <div style={{ marginTop: "3rem" }}>
          {XP.map((x) => (
            <div className="xp" key={x.co}>
              <div>
                <div className="sticky rv">
                  <span className="comark">{x.mark}</span>
                  <h3 className="h3" style={{ marginTop: "1.1rem" }}>{x.co}</h3>
                  <p className="lbl" style={{ marginTop: ".7rem" }}>{x.period}</p>
                  <p className="small" style={{ marginTop: "1rem", color: "var(--ink2)", fontWeight: 500 }}>
                    {x.role}
                  </p>
                  <p className="lbl" style={{ marginTop: ".35rem" }}>{x.loc}</p>
                  <div className="tools">
                    {x.stack.map((id) => (
                      <span key={id} title={brandName(id, id)}>
                        <BrandIcon id={id} label={brandName(id, id)} size={17} />
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <p className="lede rv" style={{ maxWidth: "52ch" }}>{x.summary}</p>
                <ul style={{ marginTop: "2rem" }}>
                  {x.hl.map((h, i) => (
                    <li className="hl rv" key={i}>
                      <span className="lbl n">{String(i + 1).padStart(2, "0")}</span>
                      <p>{h}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
