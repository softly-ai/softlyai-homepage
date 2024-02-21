/* eslint-disable tailwindcss/classnames-order */

import { cn } from "@/lib/utils";

import { FadeIn } from "@/components/animated/fade-in";

/* eslint-disable tailwindcss/enforces-negative-arbitrary-values */
export interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  imgSrc?: string;
}

export function BentoCard({
  title,
  description,
  imgSrc,
  className,
}: BentoCardProps) {
  return (
    <FadeIn
      delay={0.2}
      noVertical
      className={cn(
        "relative flex max-h-[360px] w-full flex-col overflow-hidden rounded-xl border border-[#333] bg-[#000000] transition hover:shadow-[0_0_60px_-15px_hsla(219,91%,60%,0.2)] tablet:rounded-3xl",
        className,
      )}
    >
      <div aria-hidden="true" className="resources_stroke"></div>
      <div className="px-5 pt-4 tablet:px-8 tablet:pt-8">
        <div className="relative z-10 mb-8 flex max-w-md flex-col gap-2 tablet:max-w-lg">
          <h3 className="text-lg font-bold text-white tablet:text-2xl">
            {title}
          </h3>
          <p className="text-balance break-keep text-sm text-[#a1a1a1] tablet:text-base">
            {description}
          </p>
        </div>
        <div className="absolute bottom-0 left-0 z-20 h-20 w-full bg-gradient-to-b from-[rgba(0,0,0,0)] to-[#0a0a04]"></div>
        {imgSrc && (
          <div className="relative aspect-1 h-full w-full">
            <div
              className="absolute left-0 top-0 aspect-[inherit] h-full w-full"
              style={{
                background: `url("https://sendbird.imgix.net/cms/img_01_2023-06-08-040217_ttxf.png?auto=format,compress&crop=faces&w=680") center top / contain no-repeat`,
              }}
            ></div>
          </div>
        )}
      </div>
    </FadeIn>
  );
}
