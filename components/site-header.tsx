import Image from "next/image";
import Link from "next/link";

import NavigationMenuBar from "./navigation-menubar";
import { Button } from "./ui/button";
import { Icons } from "./ui/icons";

export default function SiteHeader() {
  return (
    <>
      <div className="container flex justify-between p-4">
        <div className="flex gap-10">
          <Link href="/">
            <Image src="softlyai-logo.svg" alt="logo" width={127} height={25} />
          </Link>
          <NavigationMenuBar />
        </div>
        <Button className="hidden desktop:block">도입 문의</Button>
        <Icons.menu className="h-6 w-6 desktop:hidden" />
      </div>
    </>
  );
}
