import Icon from "@/components/Icon";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Project,
  companySummary,
  Company,
  agencyFor,
  clientProjects,
  contributors,
  projects,
  service,
} from "@/content/directory";
import type { Guide } from "@/content/guides";

export function Heading({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="intro">
      <h1>{title}</h1>
      <div className="lead">{children}</div>
    </div>
  );
}

export function Screen({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <Image
      className="screen"
      src={src}
      width={340}
      height={720}
      alt={alt}
      priority={priority}
    />
  );
}

function Orbits() {
  return (
    <svg viewBox="0 0 420 340" aria-hidden="true">
      {[-28, 32, 92].map((angle) => (
        <ellipse
          key={angle}
          cx="210"
          cy="170"
          rx="245"
          ry="85"
          transform={"rotate(" + angle + " 210 170)"}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}

export function ProjectGrid({ items }: { items: Project[] }) {
  return (
    <div className="grid">
      {items.map((p) => (
        <Link className="project" key={p.slug} href={"/projects/" + p.slug}>
          <div className={"preview " + p.slug}>
            {p.screens.length ? (
              p.screens
                .slice(0, 2)
                .map((src) => <Screen key={src} src={src} alt="" />)
            ) : (
              <>
                <Orbits />
                <Image
                  src={p.icon}
                  alt=""
                  width={108}
                  height={108}
                  className="solo-icon"
                />
              </>
            )}
          </div>
          <div className="project-name">
            <Image src={p.icon} alt="" width={45} height={45} />
            <div>
              <h3>{p.name}</h3>
              <span>
                {p.publisher ||
                  contributors(p)
                    .map((c) => c.name)
                    .join(", ")}
              </span>
            </div>
            <Icon />
          </div>
        </Link>
      ))}
    </div>
  );
}

export function Showcase() {
  const picks = ["djlingo", "my-viking", "multipharma"].flatMap((id) =>
    projects.filter((p) => p.slug === id && p.screens.length > 0)
  );
  const [index, setIndex] = useState(0);
  if (!picks.length) return null;
  const app = picks[index];
  return (
    <div className="feature">
      <Link
        className={"poster " + app.slug}
        href={"/projects/" + app.slug}
        aria-label={"View " + app.name}
      >
        <Orbits />
        <div className="phones" key={app.slug}>
          {app.screens.slice(0, 2).map((src) => (
            <Screen key={src} src={src} alt="" priority />
          ))}
        </div>
      </Link>
      <div className="caption">
        <Link aria-live="polite" href={"/projects/" + app.slug}>
          {app.name}{" "}
          <span>
            {app.publisher === contributors(app)[0]?.name ? "by" : "for"}{" "}
            {app.publisher}
          </span>{" "}
          <Icon />
        </Link>
        {picks.length > 1 && (
          <div className="arrows">
            {[-1, 1].map((n) => (
              <button
                key={n}
                type="button"
                aria-label={(n === 1 ? "Next" : "Previous") + " featured app"}
                onClick={() =>
                  setIndex((i) => (i + n + picks.length) % picks.length)
                }
              >
                <Icon name={n === 1 ? "next" : "previous"} />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function CompanyRow({ company: c }: { company: Company }) {
  const agency = agencyFor(c);
  const items = agency
    ? clientProjects(c)
    : projects.filter((p) => p.publisher === c.name);
  return (
    <article className="company-row">
      <div>
        <h3>
          <Link href={"/companies/" + c.slug}>
            {c.name} <Icon name="next" />
          </Link>
        </h3>
        {agency?.city && <span className="location">{agency.city}</span>}
      </div>
      <p>{companySummary(c)}</p>
      <div className="credits">
        {items.map((p) => (
          <Link key={p.slug} href={"/projects/" + p.slug}>
            <Image width={26} height={26} src={p.icon} alt="" />
            {p.name}
          </Link>
        ))}
        {c.slug === "easy-street" && (
          <a
            className="accent"
            href={service("/contact#call", "company_build")}
          >
            Contact Easy Street <Icon name="external" />
          </a>
        )}
      </div>
    </article>
  );
}
export function GuideList({
  items,
  nested = false,
}: {
  items: Guide[];
  nested?: boolean;
}) {
  const Title = nested ? "h3" : "h2";
  return (
    <div>
      {items.map((guide) => (
        <Link
          className="guide-row"
          key={guide.slug}
          href={"/guides/" + guide.slug}
        >
          <div>
            <Title>{guide.title}</Title>
            <p>{guide.summary}</p>
          </div>
          <Icon />
        </Link>
      ))}
    </div>
  );
}
