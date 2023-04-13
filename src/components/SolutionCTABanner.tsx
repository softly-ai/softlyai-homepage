import Image from "next/image";
import BannerImg from "../../public/images/usecase-cta-banner.png";
import Button from "./Button";

export default function SolutionCTABanner() {
  return (
    <div className="bg-bg2 mb-[60px]">
      <div className="app-container py-[52px] md:py-20 md:flex md:items-center md:justify-between md:gap-20">
        <div className="flex flex-col gap-6 md:gap-12">
          <div className="flex flex-col gap-3 md:gap-5">
            <header>
              <span className="text-label font-bold text-yellow100 md:text-paragraph">/api/&#123;your_model&#125;</span>
              <h3 className="text-headline4 font-extrabold mt-[2px] md:text-headline3">
                나만을 위한 AI로 비즈니스 성장을 달성하세요
              </h3>
            </header>
            <p className="text-label">
              AI로 해결할 수 있는 문제를 더 탐색해보고 싶으신가요?
              <br />
              SoftlyAI와 함께 AI가 열어주는 성장 가능성을 탐색하세요.
            </p>
          </div>
          <div>
            <Button filled round href="https://99w83yas2g4.typeform.com/to/wG9Yeh2p" target="_blank">
              AI 도입 문의하기
            </Button>
          </div>
        </div>
        <div className="hidden md:block">
          <Image src={BannerImg} alt="test" />
          {/* <BannerImg /> */}
        </div>
      </div>
    </div>
  );
}
