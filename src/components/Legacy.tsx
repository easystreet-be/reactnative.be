import Icon from "@/components/Icon";
import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { companies, projects } from "@/content/directory";
import Meta from "@/components/general/Meta";
export default function Legacy({
  kind,
}: {
  kind: "company" | "project" | "developer";
}) {
  const router = useRouter();
  const isCompany = kind === "company";
  const base = isCompany ? "/companies" : "/projects";
  useEffect(() => {
    if (!router.isReady) return;
    const name = router.query.name;
    const entry = (isCompany ? companies : projects).find(
      (item) => item.name === name
    );
    if (kind === "developer") {
      const user = router.query.githubUserName;
      const developer =
        typeof user === "string" &&
        user &&
        projects
          .flatMap((p) => p.developers || [])
          .find((d) => d.githubUserName === user);
      const team =
        developer &&
        companies.find(
          (c) =>
            c.name === developer.companyName ||
            (user === "easystreet-be" && c.slug === "easy-street")
        );
      if (team) {
        void router.replace("/companies/" + team.slug);
        return;
      }
    }
    void router.replace(entry ? base + "/" + entry.slug : base);
  }, [router, base, kind, isCompany]);
  return (
    <>
      <Meta title="Directory" description="Find a company or project" />
      <h1>Directory</h1>
      <Link className="text-link" href={base}>
        Browse {base.slice(1)} <Icon name="next" />
      </Link>
    </>
  );
}
