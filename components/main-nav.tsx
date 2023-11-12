"use client";

import Link from "next/link";

import MainNavigationItem from "@/components/main-nav-item";
import { Icons } from "@/components/ui/icons";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export type MenuItemProps = {
  title: string;
  description: string;
  href: string;
  comingSoon?: boolean;
};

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

// TODO: 확인 필요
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
    <div className="flex">
      <div className="px-4">
        <Popover>
          <PopoverTrigger className="flex items-center gap-2 font-medium">
            Product {<Icons.chevronDown width={16} height={16} />}
          </PopoverTrigger>
          <PopoverContent
            align="start"
            className="flex w-[283px] flex-col gap-3 border-[1px] border-zinc-800 bg-zinc-900 p-4 shadow-md"
          >
            {productMenuItems.map((product: MenuItemProps) => (
              <MainNavigationItem
                key={product.title}
                title={product.title}
                description={product.description}
                href={product.href}
                comingSoon={product.comingSoon}
              />
            ))}
          </PopoverContent>
        </Popover>
      </div>
      <div className="px-4 font-medium">
        <Link href="">Careers</Link>
      </div>
      <div className="px-4">
        <Popover>
          <PopoverTrigger className="flex items-center gap-2 font-medium">
            Company {<Icons.chevronDown width={16} height={16} />}
          </PopoverTrigger>
          <PopoverContent
            align="start"
            className="flex w-[283px] flex-col gap-3 border-[1px] border-zinc-800 bg-zinc-900 p-4 shadow-md"
          >
            {companyMenuItems.map((company: MenuItemProps) => (
              <MainNavigationItem
                key={company.title}
                title={company.title}
                description={company.description}
                href={company.href}
                comingSoon={company?.comingSoon}
              />
            ))}
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
