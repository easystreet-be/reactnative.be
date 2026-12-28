import { caseStudy, projectCredits } from "@/content/credits";
import Icon from "@/components/Icon";
import type { GetStaticProps } from "next";
import Image from "next/image";
import Link from "next/link";
import { Screen } from "@/components/Directory";
import Meta from "@/components/general/Meta";
import {
  projects,
  paths,
  companies,
  contributors,
  projectSummary,
} from "@/content/directory";
import { projectData } from "@/content/structuredData";

export const getStaticPaths = () => paths(projects);
export const getStaticProps: GetStaticProps = ({ params }) => ({
  props: { slug: params?.slug },
});

export default function AppPage({ slug }: { slug: string }) {
  const p = projects.find((app) => app.slug === slug)!;
  const publisher = companies.find((c) => c.name === p.publisher);
  const teams = contributors(p);
  const links = p.links;
  const source = caseStudy(p);
  const detail = projectCredits[slug];
  return (
    <>
      <Meta
        title={p.name + " · App"}
        description={projectSummary(p)}
        path={"/projects/" + p.slug}
        data={projectData(p, publisher)}
      />
      <Link className="back" href="/projects">
        <Icon name="previous" /> All projects
      </Link>
      <div className="profile">
        <div>
          <div className="project-title">
            <Image src={p.icon} width={82} height={82} priority alt="" />
            <h1>{p.name}</h1>
          </div>
          <p className="lead">{projectSummary(p)}</p>
          {detail && <p className="note">{detail}</p>}
          {p.isSunsetted && <p>This app has been retired. {p.sunsetReason}</p>}
          <div className="actions">
            <a className="button" href={source.href}>
              Read the {source.kind} <Icon name="external" />
            </a>
            {links?.website && links.website !== source.original && (
              <a className="text-link" href={links.website}>
                App website <Icon name="external" />
              </a>
            )}
          </div>
          <p className="note">
            {source.kind === "article" ? "Article" : "Case study"} by{" "}
            {source.author} · Checked {source.checked}
          </p>
          {source.reactNative !== source.original && (
            <p className="note">
              <a className="text-link" href={source.reactNative}>
                How {source.author} used React Native <Icon name="external" />
              </a>
            </p>
          )}
        </div>
        <dl>
          {p.publisher && (
            <>
              <dt>Publisher</dt>
              <dd>
                {publisher ? (
                  <Link href={"/companies/" + publisher.slug}>
                    {publisher.name} <Icon name="next" />
                  </Link>
                ) : (
                  p.publisher
                )}
              </dd>
            </>
          )}
          {teams.length > 0 && (
            <>
              <dt>
                {slug === "izimi" ? "Audit, fixes and redesign" : "Development"}
              </dt>
              <dd>
                {teams.map((c) => (
                  <Link key={c.slug} href={"/companies/" + c.slug}>
                    {c.name} <Icon name="next" />
                  </Link>
                ))}
              </dd>
            </>
          )}
          {p.developers
            ?.filter(
              (d) =>
                !d.companyName &&
                d.githubUserName &&
                d.githubUserName !== "easystreet-be"
            )
            .map((d) => (
              <div key={d.githubUserName}>
                <dt>Developer</dt>
                <dd>
                  <a
                    href={
                      "https://github.com/" +
                      encodeURIComponent(d.githubUserName!)
                    }
                  >
                    {d.githubUserName} <Icon name="external" />
                  </a>
                </dd>
              </div>
            ))}
          {!p.isSunsetted && (links?.appstore || links?.playstore) && (
            <>
              <dt>Get the app</dt>
              <dd>
                {links.appstore && (
                  <a href={links.appstore}>
                    App Store <Icon name="external" />
                  </a>
                )}
                {links.playstore && (
                  <a href={links.playstore}>
                    Google Play <Icon name="external" />
                  </a>
                )}
              </dd>
            </>
          )}
        </dl>
      </div>
      {p.screens.length > 0 && (
        <section>
          <h2>Inside {p.name}</h2>
          <div className={"screens " + p.slug}>
            {p.screens.map((src, i) => (
              <Screen src={src} key={src} alt={p.name + " screen " + (i + 1)} />
            ))}
          </div>
        </section>
      )}
      <Link className="text-link correction" href="/contribute">
        Suggest a correction <Icon name="next" />
      </Link>
    </>
  );
}
