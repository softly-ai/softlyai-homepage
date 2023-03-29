import Head from "next/head";
import PressContainer from "@/containers/PressContainer";

export default function press() {
  return (
    <>
      <Head>
        <title>SoftlyAI - Press</title>
        <meta property="og:title" content="SoftlyAI - Press" />
        <meta property="og:description" content="미디어 속 SoftlyAI는 어떻게 비추어지는지 확인하세요." />
        <meta property="og:url" content="https://softly.ai/" />
        <meta property="og:image" content="https://softly.ai/images/logo.svg" />
        <meta property="og:type" content="website" />
      </Head>
      <PressContainer />
    </>
  );
}
