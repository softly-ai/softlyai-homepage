import AboutInvestor from "@/components/AboutInvestor";
import Schmidt from "../../public/images/logo-schmidt.svg";
import Smilegate from "../../public/images/logo-smilegate.svg";
import Stonebridge from "../../public/images/logo-stonebridge.svg";

export default function AboutInvestorContainer() {
  const investors = [
    { name: "schmidt", imgSrc: <Schmidt /> },
    { name: "stonebridge", imgSrc: <Stonebridge /> },
    { name: "smilegate", imgSrc: <Smilegate /> },
  ];

  return <AboutInvestor investors={investors} />;
}
