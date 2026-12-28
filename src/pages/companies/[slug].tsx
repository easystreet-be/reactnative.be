import { caseStudy, companyCredits } from "@/content/credits";
import Icon from "@/components/Icon";
import type { GetStaticProps } from "next";
import Link from "next/link";
import Image from "next/image";
import Meta from "@/components/general/Meta";
import { ProjectGrid } from "@/components/Directory";
import {
  paths,
  companies,
  agencyFor,
  clientProjects,
  companySummary,
  projects,
  service,
} from "@/content/directory";
import { companyData } from "@/content/structuredData";

export const getStaticPaths = () => paths(companies);
export const getStaticProps: GetStaticProps = ({ params }) => ({
  props: { slug: params?.slug },
});

export default function Profile({ slug }: { slug: string }) {
  const c = companies.find((company) => company.slug === slug)!;
  const agency = agencyFor(c);
  const owned = projects.filter((p) => p.publisher === c.name);
  const credits = clientProjects(c);
  const credit = companyCredits[slug];
  const project = projects.find((p) => p.slug === credit?.project);
  const source = project && caseStudy(project);
  const isEasyStreet = slug === "easy-street";
  return (
    <>
      <Meta
        title={
          c.name + (agency ? " · React Native agency" : " · App publisher")
        }
        path={"/companies/" + slug}
        description={companySummary(c)}
        data={companyData(c, agency?.city)}
      />
      <Link className="back" href="/companies">
        <Icon name="previous" /> All companies
      </Link>
      <div className="profile">
        <div>
          <h1>{c.name}</h1>
          <p className="location">
            {agency?.city
              ? "Agency in " + agency.city
              : agency
              ? "Agency"
              : "App publisher"}
          </p>
          <p className="lead">{companySummary(c)}</p>
          {credit && project && source && (
            <>
              <p className="note">{credit.detail}</p>
              <p className="note">
                <a className="text-link" href={source.href}>
                  {source.author} on {project.name} <Icon name="external" />
                </a>{" "}
                · Checked {source.checked}
              </p>
            </>
          )}
          {source && source.reactNative !== source.original && (
            <p className="note">
              <a className="text-link" href={source.reactNative}>
                How {source.author} used React Native <Icon name="external" />
              </a>
            </p>
          )}
          <div className="actions">
            {isEasyStreet ? (
              <>
                <a
                  className="button"
                  href={service("/contact#call", "company_build")}
                >
                  Discuss a new app <Icon name="external" />
                </a>
                <a
                  className="text-link"
                  href={service("/services/code-audit", "company_audit")}
                >
                  Review an existing app <Icon name="external" />
                </a>
              </>
            ) : (
              c.links?.website && (
                <a className="button" href={c.links.website}>
                  Visit website <Icon name="external" />
                </a>
              )
            )}
            {c.links?.jobWebsite && (
              <a className="text-link" href={c.links.jobWebsite}>
                Careers <Icon name="external" />
              </a>
            )}
          </div>
        </div>
        <div className={"logo-panel " + slug}>
          <Image src={c.logo} width={225} height={108} alt="" />
        </div>
      </div>
      {credits.length > 0 && (
        <section>
          <h2>Client projects</h2>
          <ProjectGrid items={credits} />
        </section>
      )}
      {owned.length > 0 && (
        <section>
          <h2>{agency ? "Own products" : "Published apps"}</h2>
          <ProjectGrid items={owned} />
        </section>
      )}
    </>
  );
}
