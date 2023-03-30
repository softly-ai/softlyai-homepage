import Image from "next/image";
import Link from "next/link";
import React from "react";
import ArrowRight from "../../public/icons/arrow-forward-yellow.svg";
import UseCase1Img from "../../public/images/home-usecase-1.svg";
import UseCase2Img from "../../public/images/home-usecase-2.svg";
import UseCase3Img from "../../public/images/home-usecase-3.svg";

export default function HomeUseCase() {
  return (
    <div>
      <div className="app-container py-16 flex flex-col gap-5 md:gap-16">
        <h3 className="text-headline5 font-extrabold md:text-headline3">
          SoftlyAI는 <span className="highlight">다양한 AI 솔루션</span>에 대한 경험이 있습니다.
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 md:gap-5">
          <div className="flex flex-col items-center gap-6 mb-4 md:flex-1">
            <Image src={UseCase1Img} alt="리뷰에서 제품에 대해 만족 / 불만족한 특징 추출" />
            <p className="font-bold text-center md:text-headline5 md:font-extrabold">
              리뷰에서 제품에 대해 만족 / 불만족한 특징 추출
            </p>
          </div>
          <div className="flex flex-col items-center gap-6 mb-4 md:flex-1">
            <Image src={UseCase2Img} alt="텍스트에서 전달되는 단순 긍/부정 이상의 다양한 감정 탐지" />
            <p className="font-bold text-center md:text-headline5 md:font-extrabold">
              텍스트에서 전달되는 단순 긍/부정 이상의 다양한 감정 탐지
            </p>
          </div>
          <div className="flex flex-col items-center gap-6 mb-4 md:flex-1">
            <Image src={UseCase3Img} alt="커뮤니티 플랫폼에서 각 게시물 분석을 통한 커뮤니티 개선 및 관리" />
            <p className="font-bold text-center md:text-headline5 md:font-extrabold">
              커뮤니티 플랫폼에서 각 게시물 분석을 통한 커뮤니티 개선 및 관리
            </p>
          </div>
        </div>
        <div className="flex justify-end">
          <Link href="/solutions" className="flex items-center gap-2 font-bold text-yellow500 text-label">
            다양한 AI 적용사례 살펴보기 <Image className="text-yellow500" src={ArrowRight} alt="arrow forward" />
          </Link>
        </div>
      </div>
    </div>
  );
}
