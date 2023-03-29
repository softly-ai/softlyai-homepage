import Head from "next/head";
import AboutBanner from "@/containers/AboutBannerContainer";
import AboutCTABannerContainer from "@/containers/AboutCTABannerContainer";
import AboutInvestorContainer from "@/containers/AboutInvestorContainer";
import AboutMemberContainer from "@/containers/AboutMemberContainer";
import AboutPublicationContainer from "@/containers/AboutPublicationContainer";

export default function about() {
  return (
    <>
      <Head>
        <title>SoftlyAI - About</title>
        <meta property="og:title" content="SoftlyAI - About" />
        <meta
          property="og:description"
          content="Make AI part of every business. We believe AI has the potential to revolutionize the way we live, work, and interact, but only if it is developed in a way that is reliable, steerable, and responsible. We build impactful, powerful, and trustworthy AI that benefits every business and individual."
        />
        <meta property="og:url" content="https://softly.ai/" />
        <meta property="og:image" content="https://softly.ai/images/logo.svg" />
        <meta property="og:type" content="website" />
      </Head>
      <AboutBanner />
      <AboutPublicationContainer />
      <AboutMemberContainer />
      <AboutInvestorContainer />
      <AboutCTABannerContainer />
    </>
  );
}
