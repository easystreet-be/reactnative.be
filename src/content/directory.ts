import data from "./directory.json";

export type Project = {
  slug: string;
  name: string;
  description: string;
  icon: string;
  source: {
    author: string;
    checked: string;
    reactNative: string;
    caseStudy?: string;
  };
  screens: string[];
  publisher?: string;
  developers?: { companyName?: string; githubUserName?: string }[];
  links?: {
    appstore?: string;
    playstore?: string;
    website?: string;
    marketingWebsite?: string;
  };
  isSunsetted?: boolean;
  sunsetReason?: string;
};
export type Company = {
  name: string;
  slug: string;
  description?: string;
  logo: string;
  links?: { website?: string; jobWebsite?: string };
};
export const projects: Project[] = data.projects;
export const companies: Company[] = data.companies;

const details: Record<string, { city: string; work: string }> = {
  "aca-group": {
    city: "Hasselt",
    work: "Mobile development and modernisation of existing apps.",
  },
  "easy-street": {
    city: "Hasselt",
    work: "React Native and Expo development, code audits and app takeovers.",
  },
  icapps: {
    city: "Antwerp",
    work: "Strategy, design and development of mobile apps and other digital products.",
  },
  "in-the-pocket": {
    city: "Ghent",
    work: "Digital product design, engineering and mobile app development.",
  },
};
export function clientProjects(company: Company) {
  return projects.filter(
    (project) =>
      project.publisher !== company.name &&
      contributors(project).includes(company)
  );
}
export function agencyFor(company: Company) {
  if (!clientProjects(company).length) return null;
  return {
    city: details[company.slug]?.city,
    work: details[company.slug]?.work,
  };
}
const descriptions: Record<string, string> = {
  fednot:
    "The Federation of Belgian Notaries supports notary offices and provides digital services for the public.",
  multipharma:
    "A Belgian pharmacy network offering in-store and digital services.",
  "mobile-vikings":
    "A Belgian telecom provider offering mobile subscriptions and home internet.",
};
export function companySummary(c: Company) {
  return agencyFor(c)?.work || descriptions[c.slug] || c.description || c.name;
}
const appDescriptions: Record<string, string> = {
  izimi:
    "A digital vault from the Belgian notariat. Store important documents and choose who can access them.",
  multipharma:
    "Reserve medication at a pharmacy of your choice and ask your pharmacist for advice from home.",
  "my-viking":
    "Mobile Vikings customers can check their calls, texts and remaining data from their phone.",
};
export function projectSummary(p: Project) {
  return appDescriptions[p.slug] || p.description;
}
export function contributors(p: Project) {
  return companies.filter((c) =>
    p.developers?.some(
      (d) =>
        d.companyName === c.name ||
        (d.githubUserName === "easystreet-be" && c.slug === "easy-street")
    )
  );
}
export function service(path: string, placement: string) {
  const url = new URL(path, "https://www.easystreet.be");
  url.search = new URLSearchParams({
    utm_source: "reactnative.be",
    utm_medium: "referral",
    utm_campaign: "directory",
    utm_content: placement,
  }).toString();
  return url.href;
}
export function paths(records: { slug: string }[]) {
  return {
    paths: records.map(({ slug }) => ({ params: { slug } })),
    fallback: false as const,
  };
}
