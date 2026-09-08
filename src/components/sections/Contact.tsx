import { SectionHead } from "@/components/ui/SectionHead";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { LINKS } from "@/data/site";
import { EMAIL, PHONE, PHONE_HREF } from "@/data/site-meta";
import { Clock } from "@/components/ui/Clock";
import { CopyEmail } from "@/components/ui/CopyEmail";

export function Contact() {
  return (
    <section id="contact" className="pad">
      <div className="shell">
        <SectionHead
          no="07"
          label="Contact"
          note="Open to select work — founding-engineer roles, agentic AI systems, and backend architecture."
        />
        <h2 className="h2 stitle" style={{ maxWidth: "14ch" }}>
          Let&apos;s build something that{" "}
          <span className="it" style={{ fontWeight: 400 }}>holds up.</span>
        </h2>

        <a className="mail h2" style={{ marginTop: "2.5rem" }} href={`mailto:${EMAIL}`}>
          <span className="u">{EMAIL}</span>
        </a>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem 2.5rem", marginTop: "2rem", alignItems: "center" }}>
          <a className="ul" href={`tel:${PHONE_HREF}`}>{PHONE}</a>
          <CopyEmail />
        </div>

        <div className="links">
          {LINKS.map(([icon, label, href, handle]) => (
            <a className="lnk" href={href} target="_blank" rel="noreferrer" key={label + href}>
              <span style={{ display: "flex", alignItems: "center", gap: ".9rem", color: "var(--muted)" }}>
                <BrandIcon id={icon} label={label} size={16} />
                <span style={{ color: "var(--ink)", fontSize: ".95rem", fontWeight: 500 }}>{label}</span>
                <span className="lbl" style={{ textTransform: "none", letterSpacing: ".04em" }}>{handle}</span>
              </span>
              <span className="arw">↗</span>
            </a>
          ))}
        </div>
      </div>

      <footer>
        <div className="shell foot">
          <span className="lbl">© 2026 Akhil Abhilash K</span>
          <span className="lbl">Hyderabad · <Clock /> IST</span>
          <a className="ul" href="#hero">Back to top ↑</a>
        </div>
      </footer>
    </section>
  );
}
