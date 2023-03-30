import Head from "next/head";
import SolutionBannerContainer from "@/containers/SolutionBannerContainer";
import SolutionCTABannerContainer from "@/containers/SolutionCTABannerContainer";
import UseCaseListContainer from "@/containers/UseCaseListContainer";

export default function UseCasePage() {
  return (
    <>
      <Head>
        <title>SoftlyAI - Use Cases</title>
        <meta content="Make AI part of every business" name="description" />
        <meta content="SoftlyAI, softly, 소프트리, 소프트리에이아이, 소프틀리" name="keywords" />
        <meta property="og:title" content="SoftlyAI - Use Cases" />
        <meta property="og:description" content="다양한 AI의 가능성을 탐색해 보세요" />
        <meta property="og:url" content="https://softly.ai/" />
        <meta property="og:image" content="https://softly.ai/images/thumbnail_1600x800.png" />
        <meta property="og:image:width" content="1600" />
        <meta property="og:image:height" content="800" />
        <meta property="og:type" content="website" />
      </Head>

      <SolutionBannerContainer />
      <UseCaseListContainer />
      <SolutionCTABannerContainer />
    </>
  );
}
