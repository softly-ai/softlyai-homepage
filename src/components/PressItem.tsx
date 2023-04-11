import Image from "next/image";
import Link from "next/link";
import React from "react";
import ArrowRight from "../../public/icons/arrow-forward-yellow.svg";

export type Press = {
  title: string;
  date: string;
  link: string;
  preview: string;
};
type Props = React.PropsWithChildren<{ press: Press }>;

export default function PressItem(props: Props) {
  const { press } = props;
  return (
    <div className="flex flex-col">
      <div className="border-b border-b-gray700">
        <div className="pt-7 md:py-[48px] px-5 flex flex-col gap-5">
          <div className="flex flex-col gap-5 items-start justify-between">
            <div className="flex flex-col gap-2">
              <h2 className="text-headline4 font-extrabold">{press.title}</h2>
              <p className="text-label font-bold text-gray400">{press.date}</p>
            </div>
            <Link
              href={press.link}
              className="flex items-center gap-2 font-bold text-yellow500 text-label md:text-paragraph"
              target="_blank"
              rel="noopener noreferrer"
            >
              자세히 보기 <Image className="text-yellow500" src={ArrowRight} alt="arrow forward" />
            </Link>
          </div>
          <div>
            <p className="hidden md:block">{press.preview}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
