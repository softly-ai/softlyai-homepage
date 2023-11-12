"use client";

import Link from "next/link";

import HoverPopover from "@/components/hover-popover";
import MainNavigationItem from "@/components/main-nav-item";
import { Icons } from "@/components/ui/icons";

export type MenuItemProps = {
  title: string;
  description: string;
  href: string;
  comingSoon?: boolean;
};

// TODO: href 확인 필요
const productMenuItems = [
  {
    title: "AI.LookUP",
    description: "Done with ctrl+F. Just Ask.",
    href: "/products/ai-lookup",
    comingSoon: true,
  },
  {
    title: "AI.Chat API",
    description: "회사 고유 자료를 참고하여 의도에 알맞은 답변을 생성합니다.",
    href: "/products/ai-chat",
  },
];

// TODO: href, layout 확인 필요
const companyMenuItems = [
  {
    title: "News",
    description: "",
    href: "/company/news",
  },
  {
    title: "Publication",
    description: "",
    href: "/company/publication",
  },
];

export default function MainNavigationBar() {
  return (
    <div className="flex items-center">
      <HoverPopover
        popOverTrigger={
          <div className="flex items-center gap-2 px-4 py-2 font-medium">
            <p>Product</p> <Icons.chevronDown width={16} height={16} />
          </div>
        }
        popOverContent={productMenuItems.map((product: MenuItemProps) => (
          <MainNavigationItem
            key={product.title}
            title={product.title}
            description={product.description}
            href={product.href}
            comingSoon={product.comingSoon}
          />
        ))}
        popOverContentClassName="flex w-[283px] flex-col gap-3 border-[1px] border-zinc-800 bg-zinc-900 p-4 shadow-md"
      />
      <div className="px-4 font-medium">
        <Link href="">Careers</Link>
      </div>

      <HoverPopover
        popOverTrigger={
          <div className="flex items-center gap-2 px-4 py-2 font-medium">
            <p>Company</p> <Icons.chevronDown width={16} height={16} />
          </div>
        }
        popOverContent={companyMenuItems.map((company: MenuItemProps) => (
          <MainNavigationItem
            key={company.title}
            title={company.title}
            description={company.description}
            href={company.href}
            comingSoon={company?.comingSoon}
          />
        ))}
        popOverContentClassName="flex w-[283px] flex-col gap-3 border-[1px] border-zinc-800 bg-zinc-900 p-4 shadow-md"
      />
    </div>
  );
}
