import Image from "next/image";
import React from "react";
import Blog from "../../public/images/blog.svg";
import Github from "../../public/images/github.svg";
import LinkedIn from "../../public/images/linkedin.svg";
import NavigationLink from "./NavigationLink";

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
      <div className="text-center">
        <h4 className="text-headline5 font-extrabold mb-2">{name}</h4>
        <p className="font-light">{role}</p>
      </div>
      <div className="flex justify-center gap-2 -mt-4">
        {linkedin && (
          <NavigationLink href={linkedin} target="_blank">
            <LinkedIn />
          </NavigationLink>
        )}
        {github && (
          <NavigationLink href={github} target="_blank">
            <Github />
          </NavigationLink>
        )}
        {social && (
          <NavigationLink href={social} target="_blank">
            <Blog />
          </NavigationLink>
        )}
      </div>
    </div>
  );
}
