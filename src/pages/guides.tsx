import { Heading, GuideList } from "@/components/Directory";
import Meta from "@/components/general/Meta";
import { guides } from "@/content/guides";
export default function Guides() {
  return (
    <>
      <Meta
        title="Buyer guides"
        path="/guides"
        description="Practical guides for choosing an agency, estimating a budget, handing over an app and reviewing React Native code."
      />
      <Heading title="Buyer guides">
        Questions to ask before you commission an app or change teams. Written
        by Easy Street, the studio behind this directory.
      </Heading>
      <GuideList items={guides} />
    </>
  );
}
