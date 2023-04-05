import Image from "next/image";
import Link from "next/link";
import React from "react";
import ArrowRight from "../../public/icons/arrow-forward-yellow.svg";
import HomePublicationItem, { Publication } from "./HomePublicationItem";

type Props = React.PropsWithChildren<{ publications: Publication[] }>;

export default function AboutPublicationList(props: Props) {
  return (
    <div>
      <div className="app-container py-5 flex flex-col gap-5 labtop:py-0 labtop:flex-row labtop:gap-20 ">
        <div className="flex flex-col gap-2 labtop:shrink-0">
          <h3 className="text-headline4 font-extrabold labtop:text-headline3">Publications</h3>
          <Link
            href="/publications"
            className="flex items-center gap-2 font-bold text-yellow500 text-label labtop:text-paragraph"
          >
            모든 논문 보기 <Image className="text-yellow500" src={ArrowRight} alt="arrow forward" />
          </Link>
        </div>
        <div>
          {props.publications.map((publication) => (
            <HomePublicationItem key={publication.title} publication={publication} />
          ))}
        </div>
      </div>
    </div>
  );
}
