import type { AppProps } from "next/app";
import Layout from "@/components/general/Layout";
import "@fontsource-variable/ibm-plex-sans/wght.css";

import "@/styles/globals.css";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Layout>
      <Component {...pageProps} />
    </Layout>
  );
}
