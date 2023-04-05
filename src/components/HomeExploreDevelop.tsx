import { StaticImageData } from "next/image";
import React from "react";
import StepCard from "./StepCard";

export type Step = {
  imgSrc: StaticImageData;
  title: string;
  subTitle: string;
  description: string;
};
type Props = React.PropsWithChildren<{ title: React.ReactNode; subTitle: string; steps: Step[] }>;
export default function HomeExploreDevelop(props: Props) {
  return (
    <div>
      <div className="app-container flex flex-col py-5 gap-10 labtop:gap-20 labtop:py-0">
        <div className="text-center">
          <p className="subtitle text-label labtop:mb-1">{props.subTitle}</p>
          {props.title}
        </div>
        <div className="flex flex-col gap-[60px] labtop:gap-20">
          {props.steps.map((step, index) => (
            <StepCard key={step.title} direction={index % 2 ? "left" : "right"} {...step} />
          ))}
        </div>
      </div>
    </div>
  );
}
