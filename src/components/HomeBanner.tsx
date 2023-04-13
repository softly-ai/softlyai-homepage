import React from "react";
import Button from "./Button";

export default function HomeBanner() {
  return (
    <div className="bg-[url('/images/app-banner.png')] bg-right bg-no-repeat bg-[length:260px_520px] md:h-[calc(100vh-80px)] md:bg-[length:300px_1000px]">
      <div className="app-container h-full flex flex-col justify-center gap-10 py-[120px]">
        <div>
          <h2 className="text-headline3 font-bold mb-7 md:text-headline1 md:max-w-[900px]">
            우리 회사만을 위한 AI로 비즈니스 성장을 달성하세요
          </h2>
          <p className="text-label font-medium text-gray200 md:text-headline4">
            우리 회사의 비즈니스 목표에 최적화하여 개발된 AI 솔루션을 얻을 수 있습니다.
          </p>
          <p className="text-label font-medium text-gray200 md:text-headline4">
            SoftlyAI와 함께 비즈니스를 다음 단계로 발전시키세요.
          </p>
        </div>
        <div>
          <Button filled round href="https://195cgp443hh.typeform.com/to/Gl4kaMrY" target="_blank">
            AI 도입 문의하기
          </Button>
        </div>
      </div>
    </div>
  );
}
