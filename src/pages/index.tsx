import HomeBanner from "@/components/HomeBanner";
import HomeExpertiseContainer from "@/containers/HomeExpertiseContainer";
import HomeExploreContainer from "@/containers/HomeExploreContainer";
import HomeImplementationContainer from "@/containers/HomeImplementationContainer";
import HomePursuadeContainer from "@/containers/HomePursuadeContainer";
import HomeUseCaseContainer from "@/containers/HomeUseCaseContainer";

export default function Home() {
  return (
    <>
      <HomeBanner />
      <HomeImplementationContainer />
      <HomeExploreContainer />
      <HomePursuadeContainer />
      <HomeExpertiseContainer />
      <HomeUseCaseContainer />
    </>
  );
}
