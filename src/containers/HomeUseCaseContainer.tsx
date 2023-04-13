import HomeUseCase, { UseCase } from "@/components/HomeUseCase";

import UseCase1 from "../../public/images/home-usecase-1.png";
import UseCase2 from "../../public/images/home-usecase-2.png";
import UseCase3 from "../../public/images/home-usecase-3.png";

export default function HomeUseCaseContainer() {
  const useCases: UseCase[] = [
    { imgSrc: UseCase1, description: "리뷰에서 제품에 대해 만족 / 불만족한 특징 추출" },
    { imgSrc: UseCase2, description: "텍스트에서 전달되는 단순 긍/부정 이상의 다양한 감정 탐지" },
    { imgSrc: UseCase3, description: "커뮤니티 플랫폼에서 각 게시물 분석을 통한 커뮤니티 개선 및 관리" },
  ];

  return <HomeUseCase useCases={useCases} />;
}
