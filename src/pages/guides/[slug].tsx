import Budget from "@/components/Budget";
import Icon from "@/components/Icon";
import Link from "next/link";
import type { GetStaticProps } from "next";
import Meta from "@/components/general/Meta";
import { paths, service } from "@/content/directory";
import { guides } from "@/content/guides";

export const getStaticPaths = () => paths(guides);
export const getStaticProps: GetStaticProps = ({ params }) => ({
  props: { slug: params?.slug },
});
export default function Article({ slug }: { slug: string }) {
  const guide = guides.find((item) => item.slug === slug)!;
  return (
    <>
      <Meta
        article
        title={guide.title}
        path={"/guides/" + slug}
        description={guide.summary}
      />
      <Link className="back" href="/guides">
        <Icon name="previous" /> All guides
      </Link>
      <article className="prose">
        <h1>{guide.title}</h1>
        <p className="byline">
          By <Link href="/companies/easy-street">Easy Street</Link>, a listed
          studio that runs this directory.
        </p>
        <p className="lead">{guide.summary}</p>
        {guide.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.text}</p>
            {section.bullets && (
              <ul>
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        {guide.service.placement === "guide_cost" && <Budget />}
        <section>
          <h2>Further reading</h2>
          <ul>
            {guide.resources.map((resource) => (
              <li key={resource.href}>
                <Link href={resource.href}>
                  {resource.label}{" "}
                  <Icon
                    name={resource.href.startsWith("/") ? "next" : "external"}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <aside className="callout">
          <a
            className="text-link"
            href={service(guide.service.path, guide.service.placement)}
          >
            {guide.service.label} <Icon name="external" />
          </a>
        </aside>
      </article>
    </>
  );
}
