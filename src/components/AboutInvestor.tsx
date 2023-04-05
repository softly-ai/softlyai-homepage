import Image, { StaticImageData } from "next/image";
import React from "react";

type Investor = { name: string; imgSrc: StaticImageData };
type Props = React.PropsWithChildren<{ investors: Investor[] }>;

export default function AboutInvestor(props: Props) {
  return (
    <div className="bg-gray900">
      <div className="app-container py-[52px] flex flex-col gap-4">
        <h2 className="uppercase text-headline5 font-bold text-yellow300 text-center">our investors</h2>
        <div className="grid grid-cols-1 place-items-center gap-2 sm:grid-cols-2 labtop:grid-cols-3">
          {props.investors.map((investor) => (
            <Image key={investor.name} src={investor.imgSrc} alt={investor.name} />
          ))}
        </div>
      </div>
    </div>
  );
}
