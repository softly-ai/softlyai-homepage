import Link from "next/link";
import { NavItem } from "@/types";

import { socialConfig } from "@/config/site";

import FooterNavigationItem from "@/components/footer-nav-item";
import { Icons } from "@/components/ui/icons";

interface FooterNavProps {
  items: NavItem[];
}

export function FooterNav({ items }: FooterNavProps) {
  return (
    <div className="flex flex-col tablet:flex-row tablet:justify-between">
      <div className="flex justify-between tablet:flex-col tablet:justify-normal tablet:gap-5">
        <Icons.logo className="h-[38px] w-[168px]" />
        <div className="flex items-center">
          <Link className="p-0.5" href={socialConfig.linkedin} target="_blank">
            <Icons.linkedin className="h-7 w-7" />
          </Link>
          <Link className="p-0.5" href={socialConfig.blog} target="_blank">
            <Icons.blog className="h-7 w-7" />
          </Link>
        </div>
      </div>
      <div className="mt-[30px] flex flex-wrap gap-4 tablet:mt-0 ">
        {items.map((item, index) => (
          <FooterNavigationItem key={index} {...item} />
        ))}
      </div>
    </div>
  );
}
