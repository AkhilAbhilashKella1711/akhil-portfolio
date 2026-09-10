import { KEYWORDS, PERSON } from "@/data/content";
import site from "@/data/site.json";

/**
 * Person structured data.
 *
 * The OpenGraph and Twitter tags in layout.tsx govern how a link *previews*.
 * This is the other half, and the one search engines read: it states who the
 * page is *about* as an entity rather than as prose, which is what makes a
 * personal site eligible for rich results and lets a crawler tie the domain,
 * the GitHub account and the LinkedIn profile to one person.
 *
 * Every field here is already visible on the page. schema.org treats markup
 * describing content a visitor cannot see as spam, so nothing is invented for
 * the crawler's benefit.
 */
export function personJsonLd() {
  const [locality, country] = PERSON.location.split(",").map((s) => s.trim());

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSON.name,
    givenName: PERSON.firstName,
    familyName: PERSON.lastName,
    url: site.url,
    // the generated OG card doubles as the entity image — one less asset to keep
    image: `${site.url}/opengraph-image`,
    jobTitle: PERSON.title,
    worksFor: { "@type": "Organization", name: PERSON.company },
    address: { "@type": "PostalAddress", addressLocality: locality, addressCountry: country },
    email: `mailto:${PERSON.email}`,
    telephone: PERSON.phone,
    description: PERSON.summary,
    // KEYWORDS carries his own name for the meta tag, where it belongs;
    // knowsAbout means topics, and a person is not a topic they know about.
    knowsAbout: KEYWORDS.filter((k) => !PERSON.name.includes(k)),
    /** The profiles that corroborate this identity elsewhere. */
    sameAs: [PERSON.github, PERSON.githubOrg, PERSON.linkedin],
  };
}
