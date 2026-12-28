import Link from "next/link";
import Meta from "@/components/general/Meta";
import { Heading } from "@/components/Directory";
export default function Missing() {
  return (
    <>
      <Meta
        noindex
        title="Page not found"
        description="We couldn’t find this page."
      />
      <Heading title="Page not found">
        Try the <Link href="/projects">project directory</Link> or{" "}
        <Link href="/companies">company list</Link>.
      </Heading>
    </>
  );
}
