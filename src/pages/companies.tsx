import Icon from "@/components/Icon";
import Link from "next/link";
import Meta from "@/components/general/Meta";
import { Heading, CompanyRow } from "@/components/Directory";
import { companies, agencyFor, service } from "@/content/directory";
import { listData } from "@/content/structuredData";

export default function Companies() {
  return (
    <>
      <Meta
        title="Companies"
        description="Compare React Native agencies in Belgium by city and client work. Browse the publishers and companies behind Belgian apps."
        path="/companies"
        data={listData("Companies", "/companies", companies)}
      />
      <Heading title="React Native agencies in Belgium">
        Compare teams by the work they’ve done for clients. We list them
        alphabetically. Easy Street maintains this directory and is one of the
        agencies below.
      </Heading>
      <section id="agencies">
        <div className="section-title">
          <h2>Teams you can hire</h2>
          <Link href="/guides/react-native-agencies-belgium">
            How to choose <Icon name="next" />
          </Link>
        </div>
        {companies
          .filter((c) => agencyFor(c))
          .map((c) => (
            <CompanyRow key={c.slug} company={c} />
          ))}
      </section>
      <aside className="callout">
        <div>
          <h2>Changing teams?</h2>
          <p>
            <Link
              className="text-link"
              href="/guides/react-native-app-takeover"
            >
              Plan the handover
            </Link>{" "}
            or ask Easy Street to review your app.
          </p>
        </div>
        <a
          className="button"
          href={service("/services/code-audit", "company_audit")}
        >
          Explore a code audit <Icon name="external" />
        </a>
      </aside>
      <section>
        <div className="section-title">
          <h2>App publishers</h2>
          <Link href="/contribute">
            Add a listing <Icon name="add" />
          </Link>
        </div>
        {companies
          .filter((c) => !agencyFor(c))
          .map((c) => (
            <CompanyRow key={c.slug} company={c} />
          ))}
      </section>
    </>
  );
}
