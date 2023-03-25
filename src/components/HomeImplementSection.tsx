import Strenght1Img from "../../public/images/strength-arrow-up.png";
import Strenght2Img from "../../public/images/strength-click.png";
import StrenghtCard from "./StrenghtCard";

export default function HomeImplementSection() {
  return (
    <div className="bg-gray900">
      <div className="app-container py-16 flex flex-col gap-10 md:py-20 md:gap-16">
        <div className="text-container">
          <h2 className="text-headline4 font-extrabold text-center md:text-headline3">
            당신의 비즈니스에 최적화된 AI를 도입하세요.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          <StrenghtCard
            image={Strenght1Img}
            title="범용 AI 보다 높은 성능"
            description="나의 비즈니스에 최적화된 AI 솔루션을 경험하실 수 있습니다."
          />
          <StrenghtCard
            image={Strenght2Img}
            title="다양한 형태의 AI 제공"
            description="API, 모델 체크포인트 제공 등, 비즈니스 목표 및 상황에 따라 제공해드립니다."
          />
        </div>
      </div>
    </div>
  );
}
