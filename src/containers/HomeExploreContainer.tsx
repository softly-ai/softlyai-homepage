import HomeExploreDevelop, { Step } from "@/components/HomeExploreDevelop";
import DevelopStep1Img from "../../public/images/develop-step-1.png";
import DevelopStep2Img from "../../public/images/develop-step-2.png";
import ExploreStep1Img from "../../public/images/explore-step-1.png";
import ExploreStep2Img from "../../public/images/explore-step-2.png";

export default function HomeExploreContainer() {
  const explores: Step[] = [
    {
      imgSrc: ExploreStep1Img,
      subTitle: "step 1",
      title: "AI를 통해 달성하고자 하는 비즈니스 목표에 대해 논의합니다.",
      description:
        "AI로 무엇을 할 수 있는지 몰라도 괜찮습니다. 뚜렷한 비지니스 목표만 있다면, 나의 비즈니스에 최적화된 AI가 무엇인지 함께 고민하고, 구현을 위해 필요한 학습 데이터와 기술에 대해 논의합니다.",
    },
    {
      imgSrc: ExploreStep2Img,
      subTitle: "step 2",
      title: "목표를 달성하기 위해 구현해야 할 AI 기능을 정의합니다.",
      description:
        "앞서 정의한 목표를 바탕으로, 나의 비즈니스 맞춤형 AI를 만들기 위한 입력 데이터(Input)와 결과 형태(Output)를 구체적으로 정합니다. ",
    },
  ];

  const develops: Step[] = [
    {
      imgSrc: DevelopStep1Img,
      subTitle: "step 3",
      title: "성능과 가격, 속도를 비교하여, 최고의 가치를 줄 수 있는 AI를 개발합니다.",
      description:
        "구체적으로 정의된 AI를 구현할 수 있는 다양한 옵션 중에서 최적의 조합을 찾습니다. 성능, 비용, 속도를 고려하여 합리적인 솔루션을 개발합니다. ",
    },
    {
      imgSrc: DevelopStep2Img,
      subTitle: "step 4",
      title: "내 비즈니스를 위한 최적의 AI 솔루션을 활용하세요.",
      description:
        "나만의 데이터를 활용해 맞춤형으로 개발된 AI 솔루션은 범용 API보다 성능이 높습니다. 이제 내 비즈니스에 적합한 AI 솔루션을 활용해보세요.",
    },
  ];

  const ExploreTitle = (
    <h2 className="section-title">
      AI 전문가가 <span className="highlight">가능성</span>을 함께 탐색해드려요.
    </h2>
  );

  const DevelopTitle = (
    <h2 className="section-title">
      나의 비즈니스에 <span className="highlight"> 최적화된 AI 솔루션</span>을 적용해 보세요.
    </h2>
  );

  return (
    <>
      <HomeExploreDevelop title={ExploreTitle} subTitle="explore" steps={explores} />
      <HomeExploreDevelop title={DevelopTitle} subTitle="develop" steps={develops} />
    </>
  );
}
