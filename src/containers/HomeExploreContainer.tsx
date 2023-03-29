import HomeExploreDevelop, { Step } from "@/components/HomeExploreDevelop";
import DevelopStep1Img from "../../public/images/develop-step-1.svg";
import DevelopStep2Img from "../../public/images/develop-step-2.svg";
import ExploreStep1Img from "../../public/images/explore-step-1.svg";
import ExploreStep2Img from "../../public/images/explore-step-2.svg";

export default function HomeExploreContainer() {
  const explores: Step[] = [
    {
      imgSrc: ExploreStep1Img,
      subTitle: "step 1",
      title: "AI를 통해 달성하고자 하는 비즈니스 목표에 대해 논의합니다.",
      description:
        "AI에 대해 잘 모르셔도 괜찮습니다. 뚜렷한 비즈니스 목표와 소량의 데이터만 있다면 목표를 달성하기 위해 AI가 어떤 문제를 풀어야 하는지 함께 기획할 수 있습니다.",
    },
    {
      imgSrc: ExploreStep2Img,
      subTitle: "step 2",
      title: "목표를 달성하기 위해 구현해야 할 AI 기능을 정의합니다.",
      description:
        "앞서 기획한 내용을 바탕으로, 나의 비즈니스 맞춤형 AI를 만들기 위해 필요한 입력 데이터(Input)와 결과 형태(Output)를 구체적으로 정합니다.",
    },
  ];

  const develops: Step[] = [
    {
      imgSrc: DevelopStep1Img,
      subTitle: "step 3",
      title: "성능과 가격, 속도를 비교하여, 최고의 가치를 줄 수 있는 AI를 개발합니다.",
      description:
        "구체적으로 정의된 태스크를 수행할 수 있는 다양한 AI 옵션 중에서 최적의 조합을 찾습니다. 성능, 비용, 속도를 고려하여 합리적인 솔루션을 개발합니다.",
    },
    {
      imgSrc: DevelopStep2Img,
      subTitle: "step 4",
      title: "내 비즈니스를 위한 최적의 AI 솔루션을 활용하세요.",
      description:
        "맞춤형으로 개발된 AI 솔루션은 나의 비즈니스를 위해 제작된 유일한 AI 솔루션으로, 대안으로 쓸 수 있는 어떤 AI 솔루션보다 나의 요구사항을 가장 잘 만족합니다. 가장 합리적이고 효과적인 AI 솔루션을 비즈니스에 활용해 보세요.",
    },
  ];

  const ExploreTitle = (
    <h2 className="section-title">
      비즈니스 성장을 이끌어낼 수 있는 <span className="highlight">AI의 가능성을 탐색</span>해 보세요
    </h2>
  );

  const DevelopTitle = (
    <h2 className="section-title">
      비즈니스 목표에 최적화된 <span className="highlight">가장 효과적인 AI 솔루션</span>을 적용해 보세요
    </h2>
  );

  return (
    <>
      <HomeExploreDevelop title={ExploreTitle} subTitle="explore" steps={explores} />
      <HomeExploreDevelop title={DevelopTitle} subTitle="develop" steps={develops} />
    </>
  );
}
