import Meta from "@/components/general/Meta";
export default function Privacy() {
  return (
    <>
      <Meta
        title="Privacy"
        description="How React Native Belgium handles visitor statistics, listings and corrections."
        path="/privacy-policy"
      />
      <article className="prose">
        <h1>Privacy</h1>
        <p>
          Easy Street (Claes Consultants BV, Belgium) maintains this directory.
          Email <a href="mailto:hello@easystreet.be">hello@easystreet.be</a> to
          ask about your information or request a correction or removal.
        </p>
        <h2>Visits</h2>
        <p>
          GitHub Pages hosts the site. We use{" "}
          <a href="https://plausible.io/data-policy">Plausible</a> for aggregate
          traffic statistics. Links to Easy Street can include a code
          identifying where the link appeared. The code is shared by everyone
          using that link. See{" "}
          <a href="https://www.easystreet.be/privacy">
            Easy Street’s privacy notice
          </a>{" "}
          for what happens if you make an enquiry.
        </p>
        <h2>Contributions</h2>
        <p>
          We use email submissions to check project details and reply. Public
          listings identify the apps and teams involved. Contributions submitted
          through GitHub are public, including the account name and commit
          history. Please use email for private corrections.
        </p>
      </article>
    </>
  );
}
