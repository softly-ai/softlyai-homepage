import { UseCase } from "@/components/UseCaseItem";
import UseCaseList from "@/components/UseCaseList";
import UseCase1Img from "../../public/images/usecase-case-1.svg";
import UseCase2Img from "../../public/images/usecase-case-2.svg";
import UseCase3Img from "../../public/images/usecase-case-3.svg";
import UseCase4Img from "../../public/images/usecase-case-4.svg";
import UseCase5Img from "../../public/images/usecase-case-5.svg";
import UseCase6Img from "../../public/images/usecase-case-6.svg";
import UseCase7Img from "../../public/images/usecase-case-7.svg";

export default function UseCaseListContainer() {
  const useCases: UseCase[] = [
    {
      imgSrc: UseCase1Img,
      name: "리뷰에서 제품에 대한 만족 혹은 불만족한 특징 추출",
      description:
        "제품/서비스 사용자의 만족도를 추출하여 제품 추천, 마케팅 전략 및 개선 가능성을 파악할 수 있게 해줍니다.",
    },
    {
      imgSrc: UseCase2Img,
      name: "사용자 인터뷰 및 세일즈 커뮤니케이션 내용 요약",
      description:
        "사용자 인터뷰나 세일즈 커뮤니케이션에서 중요한 키워드를 추출하고 요약을 제공하여 정보 파악 시간을 단축하고, 정리하는 데 소요되는 시간을 줄여줍니다.",
    },
    {
      imgSrc: UseCase3Img,
      name: "VoC에서 자주 언급되는 기능 추출",
      description:
        "사용자 목소리 데이터에서 유저들이 반복적으로 언급하는 피드백이나 신규 런칭한 기능에 대한 버그/장단점 등 제품 개선에 집중해야 하는 고객 목소리를 추출하여 제품 개선에 효과적으로 활용할 수 있습니다.",
    },
    {
      imgSrc: UseCase4Img,
      name: "이력서 정보를 Structured 데이터로 변환",
      description:
        "이력서 데이터에서 필요한 정보를 key-value 구조로 추출하여 정형화된 데이터로 변환해주는 솔루션입니다. 추출된 정보는 다양한 방식으로 활용이 가능합니다.",
    },
    {
      imgSrc: UseCase5Img,
      name: "고객 피드백에서 감정 분석 및 톤 감지를 통한 인사이트 도출",
      description:
        "고객 피드백에서 감정분석 및 톤을 탐지하여 어떤 기능에 더 열광하는지, 시급하게 대응해야 하는 리뷰를 신속하게 파악할 수 있습니다. 이러한 피드백에는 만족하는 점, 불만족하는 점, 문의 사항, 버그 리포트, 신규 기능 요청 등이 포함됩니다.",
    },
    {
      imgSrc: UseCase6Img,
      name: "실시간 채팅에서 이슈를 일으킬 수 있는 콘텐츠 식별 및 차단",
      description:
        "실시간 채팅에서 인신공격, 욕설, 논란 컨텐츠를 차단하여 연예인 커뮤니티, 유튜브 스트리밍, 상황 게임 등에서 사용할 수 있습니다.",
    },
    {
      imgSrc: UseCase7Img,
      name: "커뮤니티 플랫폼에서 각 게시물 분석을 통한 커뮤니티 개선 및 관리",
      description:
        "커뮤니티 플랫폼에서 각 게시물이 어떤 목적과 특징을 가지고 있는지를 분석할 수 있습니다. 해당 게시물이 광고성 목적 혹은 단순 정보 전달 목적인지, 나아가 커뮤니티 가이드라인에 알맞은 내용을 포함하는지 등을 탐지합니다. 이를 통해, 관리자는 커뮤니티를 신속하게 개선 혹은 관리할 수 있습니다.",
    },
  ];

  return <UseCaseList useCases={useCases} />;
}
