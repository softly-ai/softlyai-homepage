import AboutBanner from "@/containers/AboutBannerContainer";
import AboutMemberContainer from "@/containers/AboutMemberContainer";
import AboutPublicationContainer from "@/containers/AboutPublicationContainer";

export default function about() {
  return (
    <>
      <AboutBanner />
      <AboutPublicationContainer />
      <AboutMemberContainer />
    </>
  );
}
