import AboutBanner from "@/containers/AboutBannerContainer";
import AboutCTABannerContainer from "@/containers/AboutCTABannerContainer";
import AboutInvestorContainer from "@/containers/AboutInvestorContainer";
import AboutMemberContainer from "@/containers/AboutMemberContainer";
import AboutPublicationContainer from "@/containers/AboutPublicationContainer";

export default function about() {
  return (
    <>
      <AboutBanner />
      <AboutPublicationContainer />
      <AboutMemberContainer />
      <AboutInvestorContainer />
      <AboutCTABannerContainer />
    </>
  );
}
