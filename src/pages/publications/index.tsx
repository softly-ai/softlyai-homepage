import Head from "next/head";
import PublicationsListContainer from "@/containers/PublicationsListContainer";

export default function publications() {
  return (
    <>
      <Head>
        <title>SoftlyAI - Publications</title>
        <meta content="SoftlyAI - Publications" name="title" />
        <meta
          content="SoftlyAI has cutting edge knowledge in NLP and has published numbers of publications in top tier venues."
          name="description"
        />
        <meta content="SoftlyAI, softly, 소프트리, 소프트리에이아이, 소프틀리" name="keywords" />
        <meta property="og:title" content="SoftlyAI - Publications" />
        <meta
          property="og:description"
          content="SoftlyAI has cutting edge knowledge in NLP and has published numbers of publications in top tier venues."
        />
      </Head>
      <PublicationsListContainer />
    </>
  );
}
