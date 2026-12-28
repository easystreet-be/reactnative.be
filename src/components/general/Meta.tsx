import Head from "next/head";
import type { StructuredData } from "@/content/structuredData";

type Props = {
  title: string;
  description: string;
  path?: string;
  article?: boolean;
  noindex?: boolean;
  data?: StructuredData;
};
export default function Meta({
  title,
  description,
  path,
  article,
  noindex,
  data,
}: Props) {
  const url = path && "https://reactnative.be" + path;
  const fullTitle = title + " | React Native Belgium";
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {url && <link rel="canonical" href={url} />}
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={article ? "article" : "website"} />
      {url && <meta property="og:url" content={url} />}
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image"
        content="https://reactnative.be/images/reactnativebelgium.png"
      />
      {data && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(data).replace(/</g, "\\u003c"),
          }}
        />
      )}
    </Head>
  );
}
