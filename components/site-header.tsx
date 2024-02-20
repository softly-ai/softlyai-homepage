import Link from "next/link";

import { navConfig } from "@/config/site";

import { MainNav } from "@/components/main-nav";
import { Icons } from "@/components/ui/icons";

export default function SiteHeader() {
  return (
    <div className="absolute top-0 z-50 h-[72px] w-full bg-black">
      <div className="container flex h-full items-center justify-between px-6 desktop:gap-10">
        <Link href="/">
          <Icons.logo className="w-[127px]" />
        </Link>
        <MainNav items={navConfig.mainNav} />
      </div>
    </div>
  );
}
