import Link from "next/link";

import { navConfig } from "@/config/site";

import { MainNav } from "@/components/main-nav";
import { Icons } from "@/components/ui/icons";

export default function SiteHeader() {
  return (
    <div className="fixed top-0 z-50 flex h-[72px] w-full items-center bg-black">
      <div className="container flex items-center justify-between px-6 py-4 desktop:gap-10">
        <Link href="/">
          <Icons.logo className="h-[25px] w-[127px]" />
        </Link>
        <MainNav items={navConfig.mainNav} />
      </div>
    </div>
  );
}
