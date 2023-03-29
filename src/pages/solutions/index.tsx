import Head from "next/head";
import SolutionBannerContainer from "@/containers/SolutionBannerContainer";
import SolutionCTABannerContainer from "@/containers/SolutionCTABannerContainer";
import UseCaseListContainer from "@/containers/UseCaseListContainer";

export default function UseCasePage() {
  return (
    <>
      <Head>
        <title>SoftlyAI - Use Cases</title>
        <meta property="og:title" content="SoftlyAI - Use Cases" />
        <meta property="og:description" content="다양한 AI의 가능성을 탐색해 보세요" />
        <meta property="og:url" content="https://softly.ai/" />
        <meta property="og:image" content="https://softly.ai/images/logo.svg" />
        <meta property="og:type" content="website" />
      </Head>

      <SolutionBannerContainer />
      <UseCaseListContainer />
      <SolutionCTABannerContainer />
    </>
  );
}
