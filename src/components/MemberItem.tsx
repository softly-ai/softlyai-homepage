import Image from "next/image";
import Link from "next/link";
import React from "react";
import Blog from "../../public/images/blog.svg";
import Github from "../../public/images/github.svg";
import LinkedIn from "../../public/images/linkedin.svg";

export type Member = {
  imgSrc: any;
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
    <div className="max-w-[200px] flex flex-col gap-5 md:basis-1/2 mx-auto">
      <Image src={imgSrc} alt={name} />
      <div className="text-center flex flex-col gap-1">
        <h4 className="text-headline5 font-extrabold">{name}</h4>
        <p className="font-light">{role}</p>
      </div>
      <div className="flex justify-center gap-2">
        {linkedin && (
          <Link href={linkedin} target="_blank">
            <LinkedIn />
          </Link>
        )}
        {github && (
          <Link href={github} target="_blank">
            <Github />
          </Link>
        )}
        {social && (
          <Link href={social} target="_blank">
            <Blog />
          </Link>
        )}
      </div>
    </div>
  );
}
