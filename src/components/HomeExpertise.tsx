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
      <div className="app-container py-5 flex flex-col gap-8 md:gap-[60px]">
        <h3 className="text-headline4 font-bold md:text-headline3">
          SoftlyAI는 <span className="highlight">글로벌 수준의 AI 전문성</span>을 갖추고 있습니다
        </h3>
        <div className="gradient-3 py-8 flex flex-col gap-5 items-center md:py-9 md:gap-9">
          <h3 className="text-label font-bold text-yellow300 uppercase md:text-headline5">
            publications in top-tier venues
          </h3>
          <div className="w-full grid grid-cols-1 place-items-center justify-center gap-5 md:grid-cols-3">
            <Image src={ACLLogo} alt="ACL" />
            <Image src={EMNLPLogo} alt="EMNLP" />
            <Image src={NAACLLogo} alt="NAACL" />
          </div>
        </div>
        <div className="flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:flex-wrap md:justify-between md:gap-8">
            {props.publications.map((publication) => (
              <HomePublicationItem key={publication.title} publication={publication} />
            ))}
          </div>
          <div className="my-5 flex justify-center md:justify-end">
            <Link href="/publications" className="flex items-center gap-2 font-bold text-yellow500 text-label">
              모든 논문 보기 <Image className="text-yellow500" src={ArrowRight} alt="arrow forward" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
