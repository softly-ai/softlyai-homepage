import React from "react";
import Link from "next/link";
import { NavItemWithDetails } from "@/types";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export type NavigationItemProps = {
  trigger: string;
  contents: NavItemWithDetails[] | null;
};

export default function NavigationItem({
  trigger,
  contents,
}: NavigationItemProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const closeTimeoutRef = React.useRef<NodeJS.Timeout>();

  const handleMouseEnter = () => {
    clearTimeout(closeTimeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 100);
  };

  return contents ? (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <Button variant={"ghost"} asChild>
          <div className="flex items-center gap-2 px-4 py-2 text-base font-medium">
            <p>{trigger}</p> <Icons.chevronDown width={16} height={16} />
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="flex w-[283px] flex-col gap-3 border-[1px] border-zinc-800 bg-zinc-900 p-4 shadow-md"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {contents.map((content: NavItemWithDetails, index) => (
          <Link
            key={index}
            href={content.href}
            className="flex flex-col gap-1 p-3"
          >
            <div className="flex gap-1">
              <p className={content.disabled ? "text-zinc-500" : "text-white"}>
                {content.title}
              </p>
              {content.comingSoon && (
                <Badge className="pointer-events-none rounded-[6px] border-[1px] border-zinc-600 bg-zinc-800 px-2 text-zinc-400">
                  출시예정
                </Badge>
              )}
            </div>
            <p className="text-sm text-zinc-500">{content.description}</p>
          </Link>
        ))}
      </PopoverContent>
    </Popover>
  ) : (
    <Button variant={"ghost"} asChild>
      <Link href="" className="px-4 text-base font-medium">
        Careers
      </Link>
    </Button>
  );
}
