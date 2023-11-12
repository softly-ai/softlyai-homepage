import Image from "next/image";
import Link from "next/link";

import MainNavigationBar from "@/components/main-nav";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";

export default function SiteHeader() {
  return (
    <div className="container sticky top-0 z-50 flex items-center justify-between bg-inherit px-6 py-4 desktop:gap-10">
      <Link href="/">
        <Icons.softlyAI />
      </Link>
      <div className="hidden items-center desktop:flex desktop:grow desktop:justify-between">
        <MainNavigationBar />
        <Button className="px-4 py-2 text-base font-semibold">
          도입 문의하기
        </Button>
      </div>
      <div className="p-2 desktop:hidden">
        <Icons.menu className="h-6 w-6" />
      </div>
    </div>
  );
}
