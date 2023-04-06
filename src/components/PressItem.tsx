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
    <div className="flex flex-col gap-5 border-b border-gray700 py-4 bp:gap-10 bp:pb-8">
      <div className="flex flex-col gap-5 bp:flex-row bp:justify-between">
        <div>
          <h4 className="text-headline5 font-extrabold bp:text-headline4">{press.title}</h4>
          <p className="text-label font-bold text-gray400">{press.date}</p>
        </div>
        <div className="link-container">
          <Link
            href={press.link}
            className="flex items-center gap-2 font-bold text-yellow500 text-label bp:text-paragraph"
            target="_blank"
            rel="noopener noreferrer"
          >
            자세히 보기 <Image className="text-yellow500" src={ArrowRight} alt="arrow forward" />
          </Link>
        </div>
      </div>
      <div className="hidden bp:block">
        <p className="text-paragraph">{press.preview}</p>
      </div>
    </div>
  );
}
