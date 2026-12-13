import { education, profile } from "@/lib/profile";

/** schema.org Person and WebSite for the homepage, built from lib/profile.ts */
export function personJsonLd(baseUrl: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${baseUrl}/#person`,
        name: profile.name,
        alternateName: profile.handle,
        url: baseUrl,
        image: `${baseUrl}${profile.avatar}`,
        email: `mailto:${profile.email}`,
        jobTitle: profile.title,
        description: profile.description,
        alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
        knowsAbout: profile.knowsAbout,
        worksFor: { "@type": "Organization", name: profile.employer },
        sameAs: Object.values(profile.links).map((link) => link.href),
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        name: profile.handle,
        url: baseUrl,
        author: { "@id": `${baseUrl}/#person` },
      },
    ],
  };
}
