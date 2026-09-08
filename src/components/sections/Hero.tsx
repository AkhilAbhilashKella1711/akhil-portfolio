import { Clock } from "@/components/ui/Clock";
import { SplitText } from "@/components/ui/SplitText";
import { GITHUB, LINKEDIN } from "@/data/site-meta";
import { SoundToggle } from "@/components/ui/SoundToggle";

export function Hero() {
  return (
    <section id="hero" className="shell">
      <div className="herogrid">
        <div>
          <div className="eyebrow rv">
            <span className="lbl live"><i />Open to select work</span>
            <span className="lbl">Hyderabad, India</span>
            <span className="lbl"><Clock /> IST</span>
          </div>

          <h1 className="h1" id="name">
            <SplitText text="AKHIL" />
            <SplitText text="ABHILASH K" />
          </h1>

          <p className="role rv">
            Founding Engineer &amp; <span className="it">Head of AI</span> at Wexa AI — I build the
            backends and agent orchestration that let AI systems{" "}
            <span className="it">actually do the work</span>, and hold up once they meet production.
          </p>

          <dl className="facts rv">
            <div className="fact"><dt className="lbl">Experience</dt><dd>3+ years</dd></div>
            <div className="fact"><dt className="lbl">Team led</dt><dd>8 engineers</dd></div>
            <div className="fact"><dt className="lbl">Published</dt><dd>IEEE</dd></div>
            <div className="fact">
              <dt className="lbl">Elsewhere</dt>
              <dd style={{ display: "flex", gap: "1rem" }}>
                <a className="ul" style={{ fontSize: ".72rem" }} href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a>
                <a className="ul" style={{ fontSize: ".72rem" }} href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              </dd>
            </div>
          </dl>
        </div>

        {/* The agent's canvas is fixed and clips itself to this box. */}
        <figure className="plate rv" id="plate">
          <figcaption className="cap">
            <span className="lbl">Fig. 01 — The agent, at rest</span>
            <SoundToggle />
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
