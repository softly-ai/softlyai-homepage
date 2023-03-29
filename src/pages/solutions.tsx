import SolutionBannerContainer from "@/containers/SolutionBannerContainer";
import SolutionCTABannerContainer from "@/containers/SolutionCTABannerContainer";
import UseCaseListContainer from "@/containers/UseCaseListContainer";

export default function UseCasePage() {
  return (
    <>
      <SolutionBannerContainer />
      <UseCaseListContainer />
      <SolutionCTABannerContainer />
    </>
  );
}
