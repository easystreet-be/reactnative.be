import Icon from "@/components/Icon";
import Link from "next/link";
import Meta from "@/components/general/Meta";
export default function Cookies() {
  return (
    <>
      <Meta
        title="Cookies"
        description="Information about cookies on React Native Belgium."
        path="/cookie-policy"
      />
      <article className="prose">
        <h1>Cookies</h1>
        <p>
          This directory uses Plausible for visitor statistics without analytics
          cookies. External sites such as app stores have their own cookie
          policies.
        </p>
        <Link href="/privacy-policy">
          Read about privacy <Icon name="next" />
        </Link>
      </article>
    </>
  );
}
