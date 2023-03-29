import Head from "next/head";
import HomeBanner from "@/components/HomeBanner";
import HomeCTABannerContainer from "@/containers/HomeCTABannerContainer";
import HomeExpertiseContainer from "@/containers/HomeExpertiseContainer";
import HomeExploreContainer from "@/containers/HomeExploreContainer";
import HomeImplementationContainer from "@/containers/HomeImplementationContainer";
import HomePursuadeContainer from "@/containers/HomePursuadeContainer";
import HomeUseCaseContainer from "@/containers/HomeUseCaseContainer";

export default function Home() {
  return (
    <>
      <Head>
        <title>SoftlyAI</title>
        <meta property="og:title" content="SoftlyAI" />
        <meta
          property="og:description"
          content="SoftlyAI는 다양한 AI 솔루션에 대한 경험과 글로벌 수준의 AI 전문성을 갖고 비즈니스 성장을 위한 AI 솔루션을 제공합니다."
        />
        <meta property="og:url" content="https://softly.ai/" />
        <meta property="og:image" content="https://softly.ai/images/logo.svg" />
        <meta property="og:type" content="website" />
      </Head>
      <HomeBanner />
      <HomeImplementationContainer />
      <HomeExploreContainer />
      <HomePursuadeContainer />
      <HomeExpertiseContainer />
      <HomeUseCaseContainer />
      <HomeCTABannerContainer />
    </>
  );
}
