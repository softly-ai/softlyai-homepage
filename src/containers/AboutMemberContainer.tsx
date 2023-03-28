import AboutMemberList from "@/components/AboutMemberList";
import { Member } from "@/components/MemberItem";
import donghoImg from "../../public/images/profile-dongho.svg";
import gyutaeImg from "../../public/images/profile-gyutae.svg";
import hojaeImg from "../../public/images/profile-hojae.svg";
import hyeminImg from "../../public/images/profile-hyeomin.svg";
import jihyunImg from "../../public/images/profile-jihyun.svg";
import jihyungImg from "../../public/images/profile-jihyung.svg";
import jinwookImg from "../../public/images/profile-jinwook.svg";
import kyuminImg from "../../public/images/profile-kyumin.svg";
import seunghoonImg from "../../public/images/profile-seunghoon.svg";
import SungjoonImg from "../../public/images/profile-sungjoon.svg";
import yeeunImg from "../../public/images/profile-yeeun.svg";

export default function AboutMemberContainer() {
  const members: Member[] = [
    {
      name: "박성준",
      role: "CEO / Co-founder",
      imgSrc: SungjoonImg,
    },
    {
      imgSrc: jihyungImg,
      name: "문지형",
      role: "CTO / Co-founder",
      linkedin: "https://www.linkedin.com/in/mjihyung/",
      github: "https://github.com/inmoonlight",
    },
    {
      imgSrc: donghoImg,
      name: "이동호",
      role: "AI Research Engineer",
      linkedin: "https://www.linkedin.com/in/dong-ho-lee-2993b9136/",
      social: "https://www.danny-lee.info/",
      github: "https://github.com/danny911kr",
    },
    {
      imgSrc: gyutaeImg,
      name: "김규태",
      role: "Software Engineer",
      linkedin: "https://www.linkedin.com/in/gyutae-kim-a4529346/",
      social: "https://twitter.com/hashascii88",
      github: "https://github.com/kimgyu",
    },
    {
      imgSrc: kyuminImg,
      name: "박규민",
      role: "AI Research Engineer",
    },
    {
      imgSrc: seunghoonImg,
      name: "오승훈",
      role: "Software Engineer",
      linkedin: "https://www.linkedin.com/in/1005hoon/",
      github: "https://github.com/1005hoon",
      social: "https://hoonnotes.com",
    },
    {
      imgSrc: jihyunImg,
      name: "연지현",
      role: "UX/UI Designer",
      linkedin: "https://www.linkedin.com/in/jihyun-yeon-548075220/",
    },
    {
      imgSrc: hyeminImg,
      name: "박혜민",
      role: "Business Development",
    },
    {
      imgSrc: jinwookImg,
      name: "이진욱",
      role: "Business Operation",
      linkedin: "www.linkedin.com/in/funco247",
    },
    {
      imgSrc: yeeunImg,
      name: "신예은",
      role: "AI Intern",
      linkedin: "https://www.linkedin.com/in/yen-shin-334992254/",
    },
    {
      imgSrc: hojaeImg,
      name: "이호재",
      role: "AI Intern",
      linkedin: "https://www.linkedin.com/in/hojae-lee-938318246/",
    },
  ];
  return <AboutMemberList members={members} />;
}
