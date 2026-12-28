import Icon from "@/components/Icon";
import Link from "next/link";
import { Heading, ProjectGrid } from "@/components/Directory";
import Meta from "@/components/general/Meta";
import { projects } from "@/content/directory";
import { listData } from "@/content/structuredData";

export default function Projects() {
  return (
    <>
      <Meta
        title="Projects"
        description="Explore Belgian React Native apps, browse real screens and see the publishers and teams credited on each project."
        path="/projects"
        data={listData("Projects", "/projects", projects)}
      />
      <Heading title="Belgian React Native apps">
        Explore apps and project credits contributed by Belgian teams. The
        credits describe past work and may differ from the current app or team.{" "}
        <Link href="/guides/belgian-react-native-apps">
          Read four Belgian app stories
        </Link>{" "}
        or{" "}
        <Link href="/companies">
          compare agencies <Icon name="next" />
        </Link>
      </Heading>
      <section>
        <div className="section-title">
          <h2>All projects ({projects.length})</h2>
          <Link href="/contribute">
            Add yours <Icon name="add" />
          </Link>
        </div>
        <ProjectGrid items={projects} />
      </section>
    </>
  );
}
