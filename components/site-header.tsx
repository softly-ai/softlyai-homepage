import Link from "next/link";

import { siteConfig } from "@/config/site";

import { MainNav } from "@/components/main-nav";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";

export default function SiteHeader() {
  return (
    <div className="container sticky top-0 z-50 flex items-center justify-between bg-inherit px-6 py-4 desktop:gap-10">
      <Link href="/">
        <Icons.softlyAI />
      </Link>
      <MainNav items={siteConfig.mainNav} />
    </div>
  );
}
