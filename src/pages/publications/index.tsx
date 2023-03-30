import Head from "next/head";
import PublicationsListContainer from "@/containers/PublicationsListContainer";

export default function publications() {
  return (
    <>
      <Head>
        <title>SoftlyAI - Publications</title>
        <meta content="Make AI part of every business" name="description" />
        <meta content="SoftlyAI, softly, 소프트리, 소프트리에이아이, 소프틀리" name="keywords" />
        <meta property="og:title" content="SoftlyAI - Publications" />
        <meta
          property="og:description"
          content="AI에 대한 업계 최고 수준의 전문 지식과 비즈니스에 대한 깊은 이해도가 뒷받침된 다양한 실무 및 연구 개발 경험을 바탕으로 가장 합리적이고 효과적인 AI 솔루션을 제공합니다."
        />
        <meta property="og:url" content="https://softly.ai/" />
        <meta property="og:image" content="https://softly.ai/images/thumbnail_1600x800.png" />
        <meta property="og:image:width" content="1600" />
        <meta property="og:image:height" content="800" />
        <meta property="og:type" content="website" />
      </Head>
      <PublicationsListContainer />
    </>
  );
}
