import React from "react";
import UseCaseItem, { UseCase } from "./UseCaseItem";

type Props = React.PropsWithChildren<{ useCases: UseCase[] }>;

export default function UseCaseList(props: Props) {
  return (
    <div>
      <div className="app-container flex flex-col gap-5 bp:gap-10">
        <h2 className="text-headline4 font-bold bp:text-headline3">
          SoftlyAI의 솔루션이 적용된 활용 사례를 둘러보세요
        </h2>
        <div className="grid grid-cols-1 gap-[60px] py-5 bp:grid-cols-2 bp:gap-y-20 ">
          {props.useCases.map((useCase) => (
            <UseCaseItem key={useCase.name} useCase={useCase} />
          ))}
        </div>
      </div>
    </div>
  );
}
