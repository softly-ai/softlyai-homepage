import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import React from "react";
import ArrowRight from "../../public/icons/arrow-forward-yellow.svg";

export type UseCase = { imgSrc: StaticImageData; description: string };
type Props = React.PropsWithChildren<{
  useCases: UseCase[];
}>;
export default function HomeUseCase(props: Props) {
  return (
    <div>
      <div className="app-container py-5 flex flex-col gap-10 labtop:gap-16">
        <h3 className="text-headline4 font-extrabold labtop:text-headline3">
          SoftlyAI는 <span className="highlight">다양한 AI 솔루션</span>에 대한 경험이 있습니다.
        </h3>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 labtop:grid-cols-3 labtop:gap-5">
          {props.useCases.map((useCase) => (
            <div className="flex flex-col gap-3 items-center labtop:flex-1">
              <Image src={useCase.imgSrc} alt="리뷰에서 제품에 대해 만족 / 불만족한 특징 추출" />
              <p className="text-paragraph font-bold text-center text-gray100 labtop:text-headline5 labtop:font-extrabold">
                {useCase.description}
              </p>
            </div>
          ))}
        </div>
        <div className="flex justify-end">
          <Link href="/solutions" className="flex items-center gap-2 font-bold text-yellow500 text-label">
            다양한 AI 적용사례 살펴보기 <Image className="text-yellow500" src={ArrowRight} alt="arrow forward" />
          </Link>
        </div>
      </div>
    </div>
  );
}
