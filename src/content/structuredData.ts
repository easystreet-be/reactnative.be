import {
  companySummary,
  contributors,
  projectSummary,
  type Company,
  type Project,
} from "./directory";
import type { Guide } from "./guides";

export type StructuredData = Record<string, unknown>;

const origin = "https://reactnative.be";
const siteName = "React Native Belgium";
const easyStreet = {
  "@type": "Organization",
  name: "Easy Street",
  url: "https://www.easystreet.be/",
};
const website = {
  "@type": "WebSite",
  "@id": origin + "/#website",
  name: siteName,
  url: origin + "/",
  inLanguage: "en",
  publisher: easyStreet,
};

function graph(...items: StructuredData[]): StructuredData {
  return { "@context": "https://schema.org", "@graph": items };
}

function breadcrumbs(...trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map(
      ({ name, path }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name,
        item: origin + path,
      })
    ),
  };
}

function organization(company: Company) {
  return {
    "@type": "Organization",
    name: company.name,
    url: company.links?.website || origin + "/companies/" + company.slug,
  };
}

export function homeData() {
  return graph(website);
}

export function listData(
  name: string,
  path: string,
  records: { name: string; slug: string }[]
) {
  return graph(
    {
      "@type": "CollectionPage",
      name,
      url: origin + path,
      isPartOf: { "@id": website["@id"] },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: records.length,
        itemListElement: records.map((record, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: record.name,
          url: origin + path + "/" + record.slug,
        })),
      },
    },
    breadcrumbs({ name, path })
  );
}

export function projectData(project: Project, publisher?: Company) {
  const path = "/projects/" + project.slug;
  const stores = [project.links?.appstore, project.links?.playstore].filter(
    Boolean
  );
  const platforms = [
    project.links?.appstore && "iOS",
    project.links?.playstore && "Android",
  ].filter(Boolean);
  return graph(
    {
      "@type": "MobileApplication",
      name: project.name,
      description: projectSummary(project),
      url: origin + path,
      image: origin + project.icon,
      operatingSystem: platforms.join(", "),
      sameAs: stores,
      publisher: publisher && organization(publisher),
      creator: contributors(project).map(organization),
    },
    breadcrumbs(
      { name: "Projects", path: "/projects" },
      { name: project.name, path }
    )
  );
}

export function companyData(company: Company, city?: string) {
  const path = "/companies/" + company.slug;
  return graph(
    {
      ...organization(company),
      description: companySummary(company),
      logo: origin + company.logo,
      mainEntityOfPage: origin + path,
      address: city && {
        "@type": "PostalAddress",
        addressLocality: city,
        addressCountry: "BE",
      },
    },
    breadcrumbs(
      { name: "Companies", path: "/companies" },
      { name: company.name, path }
    )
  );
}

export function guideData(guide: Guide) {
  const path = "/guides/" + guide.slug;
  return graph(
    {
      "@type": "Article",
      headline: guide.title,
      description: guide.summary,
      url: origin + path,
      image: origin + "/images/reactnativebelgium.png",
      inLanguage: "en",
      author: easyStreet,
      publisher: easyStreet,
      isPartOf: { "@id": website["@id"] },
    },
    breadcrumbs(
      { name: "Guides", path: "/guides" },
      { name: guide.title, path }
    )
  );
}
