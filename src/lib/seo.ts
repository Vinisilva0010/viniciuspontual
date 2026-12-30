export const SITE_URL = "https://viniciuspontual.zanvexis.com";
export const PERSON_NAME = "Vinicius Silva Pontual";
export const SAME_AS = [
  "https://www.linkedin.com/in/vinicius-pontual-dev",
  "https://github.com/Vinisilva0010",
  "https://x.com/vini77pontual",
  "https://devpost.com/Vinisilva0010",
];
export function alternatesFor(path: string, locale: string) {
  const loc = locale === "pt" ? "pt" : "en";
  return {
    canonical: `${SITE_URL}/${loc}${path}`,
    languages: {
      en: `${SITE_URL}/en${path}`,
      pt: `${SITE_URL}/pt${path}`,
      "x-default": `${SITE_URL}/en${path}`,
    },
  };
}
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSON_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/profile.jpg`,
  jobTitle: "AI Agent Engineer",
  description:
    "Rust and Solana software engineer building AI agent systems, deterministic guardrails and verifiable infrastructure. B.S. in Computer Science. Founder of Zanvexis.",
  alumniOf: { "@type": "EducationalOrganization", name: "B.S. in Computer Science" },
  knowsAbout: ["AI agents", "Rust", "Solana", "Smart contracts", "Backend engineering", "Computer Science"],
  sameAs: SAME_AS,
};
export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: PERSON_NAME,
  url: SITE_URL,
  inLanguage: ["en", "pt-BR"],
  author: { "@type": "Person", name: PERSON_NAME, url: SITE_URL },
};
