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
      <div className="app-container flex flex-col py-7 gap-5 md:gap-20 md:py-16">
        <div className="py-8 text-center">
          <p className="subtitle text-label">{props.subTitle}</p>
          {props.title}
        </div>
        <div className="flex flex-col gap-10 md:gap-20">
          {props.steps.map((step, index) => (
            <StepCard key={step.title} direction={index % 2 ? "left" : "right"} {...step} />
          ))}
        </div>
      </div>
    </div>
  );
}
