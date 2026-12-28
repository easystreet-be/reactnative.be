import Icon from "@/components/Icon";
import Link from "next/link";
import Meta from "@/components/general/Meta";
import { GuideList, ProjectGrid, Showcase } from "@/components/Directory";
import { projects, service } from "@/content/directory";
import { guides } from "@/content/guides";
import { homeData } from "@/content/structuredData";

export default function Home() {
  const selected = ["my-viking", "open-to", "izimi"].flatMap((id) =>
    projects.filter((p) => p.slug === id)
  );
  return (
    <>
      <Meta
        title="Belgian apps and agencies"
        description="Explore React Native apps made in Belgium, see which teams worked on them and compare agencies for your next project."
        path="/"
        data={homeData()}
      />
      <section className="hero">
        <div>
          <h1>
            React Native
            <br />
            Belgium<span className="period">.</span>
          </h1>
          <p className="lead">
            See how Belgian apps work, who built them and which teams you can
            hire.
          </p>
          <div className="actions">
            <Link className="button" href="/projects">
              Explore apps <Icon />
            </Link>
            <Link className="text-link" href="/companies">
              Find an agency <Icon name="next" />
            </Link>
          </div>
          <p className="byline">
            Maintained by{" "}
            <a href={service("/", "maintainer")}>
              Easy Street <Icon name="external" />
            </a>
          </p>
        </div>
        <Showcase />
      </section>
      <section>
        <div className="section-title">
          <h2>Selected projects</h2>
          <Link href="/projects">
            All {projects.length} apps <Icon name="next" />
          </Link>
        </div>
        <ProjectGrid items={selected} />
      </section>
      <section>
        <div className="section-title">
          <h2>Planning an app?</h2>
          <Link href="/guides">
            All guides <Icon name="next" />
          </Link>
        </div>
        <GuideList nested items={guides.slice(0, 3)} />
      </section>
    </>
  );
}
