import { navConfig } from "@/config/site";

import { FooterNav } from "./footer-nav";

export default function SiteFooter() {
  return (
    <footer className="w-full bg-black">
      <div className="container py-[100px]">
        <FooterNav items={navConfig.mainNav} />
        <div className="mb-6 h-[30px] border-b-[0.5px] border-b-zinc-600 tablet:h-[60px]" />
        <p className="text-sm font-normal text-zinc-300">
          회사명: (주)소프트리에이아이 | 대표자: 박성준 | 사업자등록번호:
          843-81-02613 | 주소: 서울특별시 강남구 역삼로 165 해성빌딩 팁스타운,
          5층 C | 연락처: contact@softly.ai
        </p>
        <p className="text-sm font-normal text-zinc-300">
          2023 © SoftlyAI. All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
