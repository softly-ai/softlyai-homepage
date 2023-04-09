import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import React from "react";
import Blog from "../../public/images/blog.svg";
import Github from "../../public/images/github.svg";
import LinkedIn from "../../public/images/linkedin.svg";

export type Member = {
  imgSrc: StaticImageData;
  name: string;
  role: string;
  linkedin?: string;
  github?: string;
  social?: string;
};
type Props = React.PropsWithChildren<{ member: Member }>;

export default function MemberItem(props: Props) {
  const { imgSrc, name, role, linkedin, github, social } = props.member;
  return (
    <div className="max-w-[200px] flex flex-col gap-6 md:basis-1/2">
      <Image src={imgSrc} alt={name} />
      <div className="text-center">
        <h4 className="text-headline5 font-extrabold mb-2">{name}</h4>
        <p className="font-light">{role}</p>
      </div>
      <div className="flex justify-center gap-2">
        {linkedin && (
          <Link href={linkedin} target="_blank" rel="noopener noreferrer">
            <Image src={LinkedIn} alt="linkedin" />
          </Link>
        )}
        {github && (
          <Link href={github} target="_blank" rel="noopener noreferrer">
            <Image src={Github} alt="github" />
          </Link>
        )}
        {social && (
          <Link href={social} target="_blank" rel="noopener noreferrer">
            <Image src={Blog} alt="social" />
          </Link>
        )}
      </div>
    </div>
  );
}
