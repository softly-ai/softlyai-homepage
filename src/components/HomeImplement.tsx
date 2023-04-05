import { StaticImageData } from "next/image";
import React from "react";
import StrenghtCard from "./StrenghtCard";

type Strength = { imgSrc: StaticImageData; title: string; description: string };

type Props = React.PropsWithChildren<{ strenghts: Strength[] }>;

export default function HomeImplement(props: Props) {
  return (
    <div className="bg-gray900">
      <div className="app-container py-[60px] flex flex-col gap-10 labtop:py-[100px] labtop:gap-[60px]">
        <div className="text-container">
          <h2 className="text-headline4 font-extrabold text-center labtop:text-headline3 labtop:font-bold">
            우리 회사의 비즈니스에 최적화된 유일한 AI 솔루션을 도입하세요
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 labtop:grid-cols-2 labtop:gap-[60px]">
          {props.strenghts.map((strength) => (
            <StrenghtCard
              key={strength.title}
              image={strength.imgSrc}
              title={strength.title}
              description={strength.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
