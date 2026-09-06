"use client";

import { PERSON } from "@/data/content";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { cx } from "@/lib/utils";

type Link = { k: string; v: string; href: string; arrow: string; key?: boolean; download?: string };

const LINKS: Link[] = [
  { k: "Email", v: PERSON.email, href: `mailto:${PERSON.email}`, arrow: "→" },
  { k: "Phone", v: PERSON.phone, href: `tel:${PERSON.phone.replace(/\s+/g, "")}`, arrow: "→" },
  { k: "LinkedIn", v: "kella-akhil-abhilash", href: PERSON.linkedin, arrow: "↗" },
  { k: "GitHub", v: "AkhilAbhilashKella1711", href: PERSON.github, arrow: "↗" },
  { k: "Org", v: "AstraKratos", href: PERSON.githubOrg, arrow: "↗" },
  {
    k: "Résumé",
    v: "Download PDF",
    href: PERSON.resume,
    arrow: "↓",
    key: true,
    download: "Akhil-Abhilash-K.pdf",
  },
];

/** mailto:, tel: and the same-origin résumé all stay in place; the rest open away. */
const isExternal = (href: string) => /^https?:/.test(href);

export function Contact() {
  return (
    <div className="flex flex-col justify-center">
      <Reveal>
        <p className="kicker mono-xs">
          <b>09</b>
          <span className="rule" />
          Contact · usually replies same day
        </p>
        <h2 className="contact-title">
          Building something that has to <span className="accent-text">work in production?</span>
        </h2>
        <p className="lede mt-6 max-w-[52ch]">
          I&rsquo;m open to backend and AI engineering roles, and happy to talk through an agent architecture
          that isn&rsquo;t behaving. Résumé is below; the fastest route is email.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="contact-links">
          {LINKS.map((l) => (
            <Magnetic key={l.k} strength={0.1}>
              <a
                href={l.href}
                target={isExternal(l.href) ? "_blank" : undefined}
                rel={isExternal(l.href) ? "noopener noreferrer" : undefined}
                download={l.download}
                className={cx("glass contact-link", l.key && "is-key")}
              >
                <span className="mono-xs contact-k">{l.k}</span>
                <span className="contact-v">{l.v}</span>
                <span className="contact-go" aria-hidden>
                  {l.arrow}
                </span>
              </a>
            </Magnetic>
          ))}
        </div>
      </Reveal>

      <p className="foot mono-xs">
        <span>{PERSON.name}</span>
        <i />
        <span>{PERSON.location}</span>
        <i />
        <span>Backend · agent orchestration · applied GenAI</span>
      </p>
    </div>
  );
}
