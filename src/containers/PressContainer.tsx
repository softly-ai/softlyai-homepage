import React from "react";
import FeaturedPress from "@/components/FeaturedPress";
import { Press } from "@/components/PressItem";
import PressList from "@/components/PressList";
import FeaturedImg from "../../public/images/featured-image.png";

export default function PressContainer() {
  const featured: Press = {
    title: "소프트리에이아이, Google Founders Academy 선정",
    date: "September 6, 2022",
    link: "https://korea.googleblog.com/2022/09/google-for-startups-founders-academy.html",
    preview: "여성 창업가를 위한 구글 스타트업 캠퍼스의 파운더스 아카데미 프로그램에 참여하는 스타트업을 소개합니다!",
  };

  const presses: Press[] = [
    {
      title: "인공지능 스타트업 ‘소프트리에이아이’, KISO 신규 가입",
      date: "September 27, 2022",
      link: "https://journal.kiso.or.kr/?p=11827",
      preview:
        "온라인 커뮤니티 유해콘텐츠 필터링 AI 서비스 개발 스타트업인 소프트리에이아이가 한국인터넷자율정책기구(KISO)에 가입하여 회원사가 15개사로 늘어났다.",
    },
    {
      title: "소프트리에이아이, 중기부 팁스(TIPS) 선정",
      date: "August 30, 2022",
      link: "https://www.venturesquare.net/861977",
      preview:
        "팁스는 뛰어난 기술력을 갖춘 스타트업을 지원하기 위한 중기부의 기술창업 지원 프로그램이다. 민간 투자사가 선정한 유망 스타트업에 대해 정부가 2년간 최대 5억 원의 연구개발 비용을 지원한다. 이번 팁스 선정은 소프트리에이아이의 시드 투자에 참여했던 액셀러레이터 슈미트가 주관했다.",
    },
    {
      title: "인공지능 스타트업 소프트리에이아이, 시드 투자 유치",
      date: "May 12, 2022",
      link: "https://www.venturesquare.net/854755",
      preview:
        "소프트리에이아이는 2019년 구글 박사(PhD) 펠로우십을 수상한 박성준 대표가 올해 1월 설립한 자연어처리(NLP) 기반 AI 기술 스타트업이다. 자연어처리는 사람이 의사소통에서 사용하는 언어를 컴퓨터로 분석·처리하는 기술로, 소프트리에이아이는 이를 활용해 온라인 환경에서 발생하는 의사소통 문제를 해결할 다양한 서비스를 개발하고 있다.",
    },
    {
      title: "아산나눔재단 “‘마루’ 입주, 17개 스타트업 선정”",
      date: "March 28, 2022",
      link: "https://www.venturesquare.net/851529",
      preview:
        "마루(마루180/마루360)는 아산나눔재단이 운영하는 기업가정신을 실천하고 확산하는 사람들을 위한 플랫폼으로 서울시 강남구 역삼로(창업가거리)에 위치해 있다. 2014년 4월 문을 연 마루180에 이어 2021년 11월 추가 개관한 마루360은 창업에 필요한 인프라와 네트워크, 교육 등 종합 솔루션을 제공한다.",
    },
  ];

  return (
    <div>
      <FeaturedPress press={featured} imgSrc={FeaturedImg} />
      <PressList presses={presses} />
    </div>
  );
}
