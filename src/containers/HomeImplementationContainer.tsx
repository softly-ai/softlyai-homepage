import HomeImplementSection from "@/components/HomeImplementSection";
import Strenght1Img from "../../public/images/strength-arrow-up.png";
import Strenght2Img from "../../public/images/strength-click.png";

export default function HomeImplementationContainer() {
  const strengths = [
    {
      imgSrc: Strenght1Img,
      title: "범용 AI 보다 높은 성능",
      description: "나의 비즈니스에 최적화된 AI 솔루션을 경험하실 수 있습니다.",
    },
    {
      imgSrc: Strenght2Img,
      title: "다양한 형태의 AI 제공",
      description: "API, 모델 체크포인트 제공 등, 비즈니스 목표 및 상황에 따라 제공해드립니다.",
    },
  ];

  return <HomeImplementSection strenghts={strengths} />;
}
