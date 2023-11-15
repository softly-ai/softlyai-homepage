/* eslint-disable tailwindcss/classnames-order */
import { HTMLAttributes } from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";

interface ProductProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  comingSoon?: boolean;
  description: string;
  url: string;
  external?: boolean;
}

export function Product({
  title,
  description,
  comingSoon,
  url,
  external,
}: ProductProps) {
  return (
    <Link
      className="relative h-[400px] w-full rounded-[20px]"
      href={url}
      target={external ? "_blank" : "_self"}
    >
      <div className="h-full w-full rounded-[20px] bg-gradient-to-b from-[#828282]/80 to-[#505050]/30 p-[3px]">
        <div
          className={cn(
            "relative z-30 flex h-full w-full flex-col overflow-hidden rounded-[19px] bg-contain bg-no-repeat p-6 desktop:p-9 ",
          )}
        >
          <div
            className={`absolute left-0 top-0 -z-10 h-full w-full rounded-[20px] bg-contain bg-center bg-no-repeat ${
              title === "AI.LookUp"
                ? "bg-[#C9C9C9]  bg-ailookup"
                : "bg-[#151518] bg-aichat"
            }`}
          />
          <div className="mt-auto space-y-1">
            <p className="relative z-50 text-sm font-medium leading-[14px] text-zinc-400 desktop:text-lg">
              {description}
            </p>
            <div className="relative z-50 flex items-center gap-2.5">
              <p className="z-50 text-3xl font-semibold text-white">{title}</p>
              {comingSoon && (
                <span className="z-50 inline-flex rounded-lg border border-zinc-400 bg-zinc-700 px-2 py-1.5 text-xs font-medium leading-3">
                  출시예정
                </span>
              )}
            </div>
            <div className="absolute bottom-0 left-0 z-10 h-80 w-full rounded-b-[19px] bg-gradient-to-b from-[rgba(0,0,0,0)] to-[#252525]"></div>
          </div>
        </div>
      </div>
    </Link>
  );
}
