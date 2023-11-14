import Link from "next/link";

import { siteConfig, socialConfig } from "@/config/site";

import FooterNavigationItem from "@/components/footer-nav-item";
import { Icons } from "@/components/ui/icons";

export default function SiteFooter() {
  return (
    <div className="w-full bg-black">
      <div className="container py-[100px]">
        <div className="flex flex-col tablet:flex-row tablet:justify-between">
          <div className="flex justify-between tablet:flex-col tablet:justify-normal tablet:gap-5">
            <Icons.logo className="h-[38px] w-[168px]" />
            <div className="flex items-center">
              <Link
                className="p-0.5"
                href={socialConfig.linkedin}
                target="_blank"
              >
                <Icons.linkedin className="h-7 w-7" />
              </Link>
              <Link className="p-0.5" href={socialConfig.blog} target="_blank">
                <Icons.blog className="h-7 w-7" />
              </Link>
            </div>
          </div>
          <div className="mt-[30px] flex gap-4 tablet:mt-0">
            {siteConfig.footer.map((item, index) => (
              <FooterNavigationItem key={index} {...item} />
            ))}
          </div>
        </div>
        <div className="mb-6 h-[30px] border-b-[1px] border-b-zinc-600 tablet:h-[60px]" />
        <p className="text-sm font-normal text-zinc-300">
          회사명: (주)소프트리에이아이 | 대표자 | 사업자등록번호: 843-81-02613 |
          주소: 서울 강남구 영동대로 417, 구글 스타트업 캠퍼스 | 연락처:
          contact@softly.ai
        </p>
        <p className="text-sm font-normal text-zinc-300">
          2023 © SoftlyAI. All Rights Reserved
        </p>
      </div>
    </div>
  );
}
