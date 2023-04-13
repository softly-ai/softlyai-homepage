import AboutMemberList from "@/components/AboutMemberList";
import { Member } from "@/components/MemberItem";
import Dongho from "../../public/images/profile-dongho.png";
import Gyutae from "../../public/images/profile-gyutae.png";
import Hojae from "../../public/images/profile-hojae.png";
import Hyemin from "../../public/images/profile-hyeomin.png";
import Jihyun from "../../public/images/profile-jihyun.png";
import Jihyung from "../../public/images/profile-jihyung.png";
import Jinwook from "../../public/images/profile-jinwook.png";
import Kyumin from "../../public/images/profile-kyumin.png";
import Seunghoon from "../../public/images/profile-seunghoon.png";
import Sungjoon from "../../public/images/profile-sungjoon.png";
import Yeeun from "../../public/images/profile-yeeun.png";

export default function AboutMemberContainer() {
  const members: Member[] = [
    {
      name: "Sungjoon Park",
      role: "CEO / Co-founder",
      imgSrc: Sungjoon,
      linkedin: "https://www.linkedin.com/in/sungjoon-park-815b6456/",
      social: "https://sungjoonpark.github.io/",
      github: "https://github.com/SungjoonPark",
    },
    {
      imgSrc: Jihyung,
      name: "Jihyung Moon",
      role: "CTO / Co-founder",
      linkedin: "https://www.linkedin.com/in/mjihyung/",
      social: "https://inmoonlight.github.io/about/",
      github: "https://github.com/inmoonlight",
    },
    {
      imgSrc: Dongho,
      name: "Dong-Ho Lee",
      role: "AI Research Engineer",
      linkedin: "https://www.linkedin.com/in/dong-ho-lee-2993b9136/",
      social: "https://www.danny-lee.info/",
      github: "https://github.com/danny911kr",
    },
    {
      imgSrc: Gyutae,
      name: "Gyutae Kim",
      role: "Software Engineer",
      linkedin: "https://www.linkedin.com/in/gyutae-kim-a4529346/",
      social: "https://twitter.com/hashascii88",
      github: "https://github.com/kimgyu",
    },
    {
      imgSrc: Kyumin,
      name: "Kyumin Park",
      role: "AI Research Engineer",
      linkedin: "https://www.linkedin.com/in/kyumin-park-6b2431195/",
      github: "https://github.com/Kyumin-Park",
    },
    {
      imgSrc: Seunghoon,
      name: "Seunghoon Oh",
      role: "Software Engineer",
      linkedin: "https://www.linkedin.com/in/1005hoon/",
      social: "https://hoonnotes.com",
      github: "https://github.com/1005hoon",
    },
    {
      imgSrc: Jihyun,
      name: "Jihyun Yeon",
      role: "UX/UI Designer",
      linkedin: "https://www.linkedin.com/in/jihyun-yeon-548075220/",
      social: "https://twitter.com/su_zyeon628",
    },
    {
      imgSrc: Hyemin,
      name: "Hyeomin Park",
      role: "Business Development",
      linkedin: "https://www.linkedin.com/in/hyeominpark/",
    },
    {
      imgSrc: Jinwook,
      name: "Jinwook Lee",
      role: "Business Operation",
      linkedin: "https://www.linkedin.com/in/funco247",
    },
    {
      imgSrc: Yeeun,
      name: "Ye-Eun Shin",
      role: "AI Intern",
      linkedin: "https://www.linkedin.com/in/yen-shin-334992254/",
    },
    {
      imgSrc: Hojae,
      name: "Hojae Lee",
      role: "AI Intern",
      linkedin: "https://www.linkedin.com/in/hojae-lee-938318246/",
    },
  ];
  return <AboutMemberList members={members} />;
}
