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
      name: "Sungjoon Park",
      role: "CEO / Co-founder",
      imgSrc: SungjoonImg,
      linkedin: "https://www.linkedin.com/in/sungjoon-park-815b6456/",
      social: "https://sungjoonpark.github.io/",
      github: "https://github.com/SungjoonPark",
    },
    {
      imgSrc: jihyungImg,
      name: "Jihyung Moon",
      role: "CTO / Co-founder",
      linkedin: "https://www.linkedin.com/in/mjihyung/",
      social: "https://inmoonlight.github.io/about/",
      github: "https://github.com/inmoonlight",
    },
    {
      imgSrc: donghoImg,
      name: "Dong-Ho Lee",
      role: "AI Research Engineer",
      linkedin: "https://www.linkedin.com/in/dong-ho-lee-2993b9136/",
      social: "https://www.danny-lee.info/",
      github: "https://github.com/danny911kr",
    },
    {
      imgSrc: gyutaeImg,
      name: "Gyutae Kim",
      role: "Software Engineer",
      linkedin: "https://www.linkedin.com/in/gyutae-kim-a4529346/",
      social: "https://twitter.com/hashascii88",
      github: "https://github.com/kimgyu",
    },
    {
      imgSrc: kyuminImg,
      name: "Kyumin Park",
      role: "AI Research Engineer",
      linkedin: "https://www.linkedin.com/in/kyumin-park-6b2431195/",
      github: "https://github.com/Kyumin-Park",
    },
    {
      imgSrc: seunghoonImg,
      name: "Seunghoon Oh",
      role: "Software Engineer",
      linkedin: "https://www.linkedin.com/in/1005hoon/",
      social: "https://hoonnotes.com",
      github: "https://github.com/1005hoon",
    },
    {
      imgSrc: jihyunImg,
      name: "Jihyun Yeon",
      role: "UX/UI Designer",
      linkedin: "https://www.linkedin.com/in/jihyun-yeon-548075220/",
      social: "https://twitter.com/su_zyeon628",
    },
    {
      imgSrc: hyeminImg,
      name: "Hyeomin Park",
      role: "Business Development",
      linkedin: "https://www.linkedin.com/in/hyeominpark/",
    },
    {
      imgSrc: jinwookImg,
      name: "Jinwook Lee",
      role: "Business Operation",
      linkedin: "https://www.linkedin.com/in/funco247",
    },
    {
      imgSrc: yeeunImg,
      name: "Ye-Eun Shin",
      role: "AI Intern",
      linkedin: "https://www.linkedin.com/in/yen-shin-334992254/",
    },
    {
      imgSrc: hojaeImg,
      name: "Hojae Lee",
      role: "AI Intern",
      linkedin: "https://www.linkedin.com/in/hojae-lee-938318246/",
    },
  ];
  return <AboutMemberList members={members} />;
}
