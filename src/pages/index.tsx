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
        <meta content="Make AI part of every business" name="description" />
        <meta content="SoftlyAI, softly, 소프트리, 소프트리에이아이, 소프틀리" name="keywords" />
        <meta property="og:title" content="SoftlyAI" />
        <meta
          property="og:description"
          content="Make AI part of every business. We believe AI has the potential to revolutionize the way we live, work, and interact, but only if it is developed in a way that is reliable, steerable, and responsible. We build impactful, powerful, and trustworthy AI that benefits every business and individual."
        />
        <meta property="og:url" content="https://softly.ai/" />
        <meta property="og:image" content="https://softly.ai/images/thumbnail_1600x800.png" />
        <meta property="og:image:width" content="1600" />
        <meta property="og:image:height" content="800" />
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
