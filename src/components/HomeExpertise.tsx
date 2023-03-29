import Image from "next/image";
import Link from "next/link";
import React from "react";
import ArrowRight from "../../public/icons/arrow-forward-yellow.svg";
import ACLLogo from "../../public/images/acl-logo.svg";
import EMNLPLogo from "../../public/images/emnlp-logo.svg";
import NAACLLogo from "../../public/images/naacl-logo.svg";
import HomePublicationItem, { Publication } from "./HomePublicationItem";

type Props = React.PropsWithChildren<{ publications: Publication[] }>;

export default function HomeExpertise(props: Props) {
  return (
    <div>
      <div className="app-container py-16 flex flex-col gap-5 md:gap-16 md:py-32 ">
        <h3 className="text-headline5 font-extrabold text-center md:text-headline3 md:text-left">
          SoftlyAI는 <span className="highlight">글로벌 수준의 AI 전문성</span>을 갖추고 있습니다
        </h3>
        <div className="gradient-3 flex flex-col gap-6 py-9 items-center md:gap-9">
          <h3 className="font-bold text-yellow300 uppercase md:text-headline5">publications in top-tier venues</h3>
          <div className="w-full flex items-center justify-between gap-5">
            <Image src={ACLLogo} className="w-[120px] md:w-[200px]" alt="ACL" />
            <Image src={EMNLPLogo} className="w-[120px] md:w-[200px]" alt="EMNLP" />
            <Image src={NAACLLogo} className="w-[120px] md:w-[200px]" alt="NAACL" />
          </div>
        </div>
        <div className="flex flex-col md:flex-row md:flex-wrap md:justify-between md:gap-8">
          {props.publications.map((publication) => (
            <HomePublicationItem key={publication.title} publication={publication} />
          ))}
        </div>
        <div className="flex justify-end">
          <Link href="/publications" className="flex items-center gap-2 font-bold text-yellow500 text-label">
            모든 논문 보기 <Image className="text-yellow500" src={ArrowRight} alt="arrow forward" />
          </Link>
        </div>
      </div>
    </div>
  );
}
