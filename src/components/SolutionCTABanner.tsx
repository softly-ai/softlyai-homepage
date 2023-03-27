import Image from "next/image";
import BannerImg from "../../public/images/usecase-cta-banner.svg";
import CTAButton from "./CTAButton";

export default function SolutionCTABanner() {
  return (
    <div>
      <div className="app-container">
        <div className="bg-bg2 py-10 px-4 md:flex md:items-center">
          <div className="flex flex-col gap-6 md:gap-12">
            <div className="flex flex-col gap-3 md:gap-5">
              <header>
                <span className="text-label font-bold text-yellow300 md:text-paragraph">/api/&#123;your_api&#125;</span>
                <h3 className="text-headline4 font-extrabold md:text-headline3">
                  나만을 위한 AI로 비즈니스 성장을 달성하세요.
                </h3>
              </header>
              <p className="text-label">
                AI로 풀 수 있는 문제를 더 탐색해보고 싶으신가요?
                <br />
                전문가와 미팅을 통해 AI가 열어주는 가능성을 탐색하세요.
              </p>
            </div>
            <div>
              <CTAButton />
            </div>
          </div>
          <div className="hidden md:block">
            <Image src={BannerImg} alt="SoftlyAI" />
          </div>
        </div>
      </div>
    </div>
  );
}
