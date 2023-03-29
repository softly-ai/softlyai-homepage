import Image from "next/image";
import BannerImg from "../../public/images/solution-banner.svg";
import CTAButton from "./CTAButton";

export default function SolutionBanner() {
  return (
    <div>
      <div className="gradient-1">
        <div className="app-container py-16 md:flex md:justify-between md:items-center">
          <div className="flex flex-col items-center gap-5 md:items-start md:gap-12">
            <h2 className="text-headline4 font-extrabold md:text-headline2">다양한 AI의 가능성을 탐색해 보세요</h2>
            <CTAButton />
          </div>
          <div className="image-container hidden md:block">
            <div className="relative min-h-[260px]">
              <Image src={BannerImg} alt="SoftlyAI" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
