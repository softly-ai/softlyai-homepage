import HomeBanner from "@/components/HomeBanner";
import HomeExploreContainer from "@/containers/HomeExploreContainer";
import HomeImplementationContainer from "@/containers/HomeImplementationContainer";
import HomePursuadeContainer from "@/containers/HomePursuadeContainer";

export default function Home() {
  return (
    <>
      <HomeBanner />
      <HomeImplementationContainer />
      <HomeExploreContainer />
      <HomePursuadeContainer />
    </>
  );
}
