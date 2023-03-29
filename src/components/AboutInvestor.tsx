import Image, { StaticImageData } from "next/image";
import React from "react";

type Investor = { name: string; imgSrc: StaticImageData };
type Props = React.PropsWithChildren<{ investors: Investor[] }>;

export default function AboutInvestor(props: Props) {
  return (
    <div className="bg-gray900">
      <div className="app-container py-12">
        <h2 className="uppercase text-headline5 font-bold text-yellow300 text-center">our investors</h2>
        <div className="flex flex-col gap-10 items-center mt-4 md:max-w-5xl md:flex-row md:justify-between md:mx-auto">
          {props.investors.map((investor) => (
            <Image key={investor.name} src={investor.imgSrc} alt={investor.name} />
          ))}
        </div>
      </div>
    </div>
  );
}
