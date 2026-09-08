import { SectionHead } from "@/components/ui/SectionHead";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { AWARDS } from "@/data/site";

export function Recognition() {
  return (
    <section id="recognition" className="pad">
      <div className="shell">
        <SectionHead
          no="06"
          label="Signals"
          note="Hackathons won, research published, and one energy-generating speed breaker."
        />
        <h2 className="h2 stitle">Recognition</h2>

        <div style={{ marginTop: "2.5rem" }}>
          {AWARDS.map(([year, title, org, detail, icon]) => (
            <div className="awrow rv" key={title}>
              <div style={{ display: "flex", alignItems: "baseline", gap: ".9rem" }}>
                <span className="lbl num" style={{ color: "var(--ink)" }}>{year}</span>
                {icon ? (
                  <span style={{ color: "var(--faint)" }}>
                    <BrandIcon id={icon} label={org} size={15} />
                  </span>
                ) : null}
              </div>
              <div>
                <h3 className="h4" style={{ textWrap: "balance" }}>{title}</h3>
                <p className="lbl" style={{ marginTop: ".5rem" }}>{org}</p>
              </div>
              <p className="small">{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
