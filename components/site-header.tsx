import Image from "next/image";

import { Icons } from "./ui/icons";

export default function SiteHeader() {
  return (
    <>
      <div className="container flex justify-between p-4">
        <Image
          src="softlyai-logo-full.svg"
          alt="logo"
          width={127}
          height={25}
        />
        <Icons.menu className="h-6 w-6 desktop:hidden" />
      </div>
    </>
  );
}
