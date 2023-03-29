import AboutInvestor from "@/components/AboutInvestor";
import Schmidt from "../../public/images/logo-schmidt.svg";
import Smilegate from "../../public/images/logo-smilegate.svg";
import Stonebridge from "../../public/images/logo-stonebridge.svg";

export default function AboutInvestorContainer() {
  const investors = [
    { name: "schmidt", imgSrc: Schmidt },
    { name: "smilegate", imgSrc: Smilegate },
    { name: "stonebridge", imgSrc: Stonebridge },
  ];

  return <AboutInvestor investors={investors} />;
}
