import Image from "next/image";
import Link from "next/link";
import React from "react";
import ArrowRight from "../../public/icons/arrow-forward-yellow.svg";
import HomePublicationItem, { Publication } from "./HomePublicationItem";

type Props = React.PropsWithChildren<{ publications: Publication[] }>;

export default function AboutPublicationList(props: Props) {
  return (
    <div className="my-10 md:my-20">
      <div className="app-container md:flex md:justify-between md:gap-20">
        <div className="header flex flex-col gap-2 md:shrink-0">
          <h3 className="text-headline4 font-extrabold md:text-headline3">Publications</h3>
          <Link
            href="/publications"
            className="flex items-center gap-2 font-bold text-yellow500 text-label md:text-paragraph"
          >
            모든 논문 보기 <Image className="text-yellow500" src={ArrowRight} alt="arrow forward" />
          </Link>
        </div>
        <div className="my-5 md:my-0">
          {props.publications.map((publication) => (
            <HomePublicationItem key={publication.title} publication={publication} />
          ))}
        </div>
      </div>
    </div>
  );
}
