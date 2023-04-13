import Image from "next/image";
import React from "react";
import ArrowRight from "./ArrowRight";
import NavigationLink from "./NavigationLink";

export type UseCase = { imgSrc: any; description: string };
type Props = React.PropsWithChildren<{
  useCases: UseCase[];
}>;
export default function HomeUseCase(props: Props) {
  return (
    <div>
      <div className="app-container py-5 flex flex-col gap-10 md:gap-[60px]">
        <h3 className="text-headline4 font-extrabold md:text-headline3">
          SoftlyAI는 <span className="highlight">다양한 AI 솔루션</span>에 대한 경험이 있습니다.
        </h3>
        <div className="flex flex-col gap-y-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 ">
            {props.useCases.map((useCase) => (
              <div key={useCase.description} className="flex flex-col gap-3 items-center md:flex-1">
                <Image src={useCase.imgSrc} alt={useCase.description} />
                <p className="text-paragraph font-bold text-center text-gray100 md:text-headline5 md:font-extrabold">
                  {useCase.description}
                </p>
              </div>
            ))}
          </div>
          <div className="flex justify-center md:justify-end">
            <NavigationLink colored to="/solutions" icon={<ArrowRight />}>
              다양한 AI 적용사례 살펴보기
            </NavigationLink>
          </div>
        </div>
      </div>
    </div>
  );
}
