import HomeUseCase, { UseCase } from "@/components/HomeUseCase";

import UseCase1Img from "../../public/images/home-usecase-1.svg";
import UseCase2Img from "../../public/images/home-usecase-2.svg";
import UseCase3Img from "../../public/images/home-usecase-3.svg";

export default function HomeUseCaseContainer() {
  const useCases: UseCase[] = [
    { imgSrc: UseCase1Img, description: "리뷰에서 제품에 대해 만족 / 불만족한 특징 추출" },
    { imgSrc: UseCase2Img, description: "텍스트에서 전달되는 단순 긍/부정 이상의 다양한 감정 탐지" },
    { imgSrc: UseCase3Img, description: "커뮤니티 플랫폼에서 각 게시물 분석을 통한 커뮤니티 개선 및 관리" },
  ];

  return <HomeUseCase useCases={useCases} />;
}
