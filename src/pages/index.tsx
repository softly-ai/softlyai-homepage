import HomeBanner from "@/components/HomeBanner";
import HomeExploreContainer from "@/containers/HomeExploreContainer";
import HomeImplementationContainer from "@/containers/HomeImplementationContainer";

export default function Home() {
  return (
    <>
      <HomeBanner />
      <HomeImplementationContainer />
      <HomeExploreContainer />
    </>
  );
}
