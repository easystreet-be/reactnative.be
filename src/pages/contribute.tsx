import Icon from "@/components/Icon";
import Meta from "@/components/general/Meta";
import { repository } from "@/components/general/Layout";
import { service } from "@/content/directory";

export default function Contribute() {
  const mail =
    "mailto:hello@easystreet.be?subject=" +
    encodeURIComponent("React Native Belgium listing") +
    "&body=" +
    encodeURIComponent(
      "App name and link\n\nWhat the app does\n\nPublisher, development team and Belgian connection\n\nEvidence of React Native use\n\nWhat to add or change\n"
    );
  return (
    <>
      <Meta
        title="Add a project or correct a listing"
        path="/contribute"
        description="Suggest a Belgian React Native project or correct an existing credit by email or GitHub. Listings are free."
      />
      <article className="prose">
        <h1>Add a project</h1>
        <p className="lead">
          Did a Belgian developer, studio or publisher help bring a React Native
          app to life? Tell us about it.
        </p>
        <h2>What to send</h2>
        <ul>
          <li>
            The app name, a public link and a sentence about what it does.
          </li>
          <li>
            The publisher, each contributor’s role and the connection to
            Belgium.
          </li>
          <li>
            A source confirming React Native use, such as a case study, public
            repository or note from the team.
          </li>
        </ul>
        <p>
          For corrections, send the listing URL and the credit or detail to
          change. Only send images you have permission to publish.
        </p>
        <div className="actions">
          <a className="button" href={mail}>
            Email a submission <Icon name="external" />
          </a>
          <a href={repository}>
            Contribute on GitHub <Icon name="external" />
          </a>
        </div>
        <h2>How listings work</h2>
        <p>
          Easy Street reviews submissions and also has a listing. Inclusion is
          free. We check project credits and list companies alphabetically
          within each group. Easy Street also promotes its own services in
          labelled links. You can reach us at{" "}
          <a href="mailto:hello@easystreet.be">hello@easystreet.be</a>.
        </p>
        <h2>Working with another studio?</h2>
        <p>
          For a separate commercial enquiry,{" "}
          <a href={service("/services/staff-augmentation", "partner_staff")}>
            see how Easy Street joins existing teams <Icon name="external" />
          </a>
          .
        </p>
      </article>
    </>
  );
}
