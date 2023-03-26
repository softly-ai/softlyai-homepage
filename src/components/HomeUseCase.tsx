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
          Softly.AI는 <span className="highlight">다양한 AI 솔루션</span>에 대한 경험이 있습니다.
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3">
          <div className="flex flex-col gap-6 mb-4 md:flex-1">
            <div className="pt-[380px] relative">
              <Image src={UseCase1Img} alt="" fill style={{ objectFit: "cover" }} />
            </div>
            <p className="font-bold text-center md:text-headline5 md:font-extrabold">VoC에서 자주 언급되는 기능 추출</p>
          </div>
          <div className="flex flex-col gap-6 mb-4 md:flex-1">
            <div className="pt-[380px] relative">
              <Image src={UseCase2Img} alt="" fill style={{ objectFit: "cover" }} />
            </div>
            <p className="font-bold text-center md:text-headline5 md:font-extrabold">
              고객 피드백에서 감정 분석 및 톤 감지를 통한 인사이트 도출
            </p>
          </div>
          <div className="flex flex-col gap-6 mb-4 md:flex-1">
            <div className="pt-[380px] relative">
              <Image src={UseCase3Img} alt="" fill style={{ objectFit: "cover" }} />
            </div>
            <p className="font-bold text-center md:text-headline5 md:font-extrabold">
              실시간 채팅에서 이슈를 일으킬 수 있는 콘텐츠 식별 및 차단
            </p>
          </div>
        </div>
        <div className="flex justify-end">
          <Link href="/solutions" className="flex items-center gap-2 font-bold text-yellow500 text-label">
            다양한 AI 솔루션 보기 <Image className="text-yellow500" src={ArrowRight} alt="arrow forward" />
          </Link>
        </div>
      </div>
    </div>
  );
}
