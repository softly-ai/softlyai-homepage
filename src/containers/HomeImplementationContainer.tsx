import HomeImplement from "@/components/HomeImplement";
import Strenght1Img from "../../public/images/strength-arrow-up.svg";
import Strenght2Img from "../../public/images/strength-click.svg";

export default function HomeImplementationContainer() {
  const strengths = [
    {
      imgSrc: Strenght1Img,
      title: "범용 AI 보다 높은 성능",
      description:
        "우리 회사의 비즈니스에 최적화된 AI 솔루션을 경험하실 수 있습니다. 대안으로 쓸 수 있는 어떤 AI 솔루션보다 필요한 요구사항을 가장 잘 만족합니다.",
    },
    {
      imgSrc: Strenght2Img,
      title: "다양한 형태의 AI 제공",
      description: "API나 모델 체크포인트 등 비즈니스 목표 및 상황에 맞는 형태로 AI를 제공해드립니다.",
    },
  ];

  return <HomeImplement strenghts={strengths} />;
}
