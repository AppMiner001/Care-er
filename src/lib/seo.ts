import logo from "@/assets/care-er-logo.png";
import { pages, type PagePath } from "./pages";
import { absoluteUrl, company } from "./site-config";

const organization = {
  "@type": "Organization",
  "@id": absoluteUrl("/#organization"),
  name: "care-er",
  legalName: "Care-er AB",
  url: absoluteUrl(),
  logo: absoluteUrl(logo),
  email: company.email,
  telephone: company.phone.replaceAll(" ", ""),
  sameAs: [company.linkedin],
  address: {
    "@type": "PostalAddress",
    streetAddress: company.street,
    postalCode: company.postalCode,
    addressLocality: company.city,
    addressCountry: "SE",
  },
};

const website = {
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  name: organization.name,
  url: absoluteUrl(),
  inLanguage: "sv-SE",
  publisher: { "@id": organization["@id"] },
};

export function pageHead(path: PagePath) {
  const { title, description, service } = pages[path];
  const url = absoluteUrl(path);
  const page = {
    "@type": path === "/om-oss" ? "AboutPage" : "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: website.inLanguage,
    isPartOf: { "@id": website["@id"] },
    mainEntity: service
      ? {
          "@type": "Service",
          "@id": `${url}#service`,
          name: service,
          description,
          url,
          provider: { "@id": organization["@id"] },
        }
      : undefined,
  };

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@graph": [organization, website, page],
        },
      },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
