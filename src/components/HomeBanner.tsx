import Link from "next/link";
import React from "react";

export default function HomeBanner() {
  return (
    <div className="bg-[url('/images/app-banner.png')] bg-right bg-no-repeat bg-[length:360px_520px] labtop:bg-[length:688px_1000px]">
      <div className="app-container flex flex-col gap-10 py-16 labtop:py-[280px] labtop:gap-20 ">
        <div>
          <h2 className="text-headline2 font-bold mb-7 labtop:text-[76px] labtop:max-w-[900px]">
            우리 회사만을 위한 AI로 비즈니스 성장을 달성하세요
          </h2>
          <p className="text-label font-medium labtop:text-headline4">
            우리 회사의 비즈니스 목표에 최적화하여 개발된 AI 솔루션을 얻을 수 있습니다.
          </p>
          <p className="text-label font-medium labtop:text-headline4">
            SoftlyAI와 함께 비즈니스를 다음 단계로 발전시키세요.
          </p>
        </div>
        <div className="">
          <Link
            href="https://99w83yas2g4.typeform.com/to/wG9Yeh2p"
            target="_blank"
            rel="noopener noreferrer"
            className="cta button inline-block"
          >
            AI 도입 문의하기
          </Link>
        </div>
      </div>
    </div>
  );
}
