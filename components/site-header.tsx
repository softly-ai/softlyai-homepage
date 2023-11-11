import Image from "next/image";
import Link from "next/link";

import SiteMenubar from "./site-menubar";
import { Button } from "./ui/button";
import { Icons } from "./ui/icons";

export default function SiteHeader() {
  return (
    <>
      <div className="container flex items-center justify-between p-4">
        <div className="flex items-center gap-10">
          <Link href="/">
            <Image src="softlyai-logo.svg" alt="logo" width={127} height={25} />
          </Link>
          <SiteMenubar />
        </div>
        <Button className="hidden px-4 py-2 desktop:block">도입 문의</Button>
        <div className="p-2 desktop:hidden">
          <Icons.menu className="h-6 w-6" />
        </div>
      </div>
    </>
  );
}
