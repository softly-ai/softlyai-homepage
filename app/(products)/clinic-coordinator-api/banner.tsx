import Link from "next/link";

import { ctaConfig } from "@/config/site";

import { FadeIn } from "@/components/animated/fade-in";
import { Spacer } from "@/components/spacer";
import { Button } from "@/components/ui/button";

interface BannerProps {}

export function Banner(props: BannerProps) {
  return (
    <div className="relative z-0 flex w-auto flex-col items-center gap-8 pb-16 pt-[48px] tablet:gap-20 tablet:pb-24 tablet:pt-16 desktop:pb-32 desktop:pt-20">
      <div className="space-y-14">
        <FadeIn className="text-group space-y-4 text-center tablet:space-y-7">
          <h2 className="text-4xl font-extrabold tracking-tight text-[#ededed] tablet:text-6xl tablet:leading-tight">
            Build in-app <br />
            AI Clinic Coordinator
          </h2>
          <p className="tracking-tight text-[#ededed]">
            온라인 의료 서비스를 위한 AI 코디네이터
          </p>
        </FadeIn>
        <FadeIn delay={0.1} className="button-group flex justify-center">
          <Button
            size="lg"
            className="rounded-full font-bold tracking-tight"
            asChild
          >
            <Link href={ctaConfig.homepage.url} target="_blank">
              Request a demo
            </Link>
          </Button>
        </FadeIn>
      </div>
      <FadeIn delay={0.2} className="container grid w-full tablet:grid-cols-11">
        <div className="col-span-3 hidden text-right tablet:flex tablet:flex-col tablet:justify-center tablet:gap-[120px]">
          <div className="feature border-t-[0.5px] border-t-white">
            <p className="py-4 text-xl font-bold tracking-tight">진단서 작성</p>
          </div>
          <div className="feature border-t-[0.5px] border-t-white">
            <p className="py-4 text-xl font-bold tracking-tight">
              가장 적합한 의료 서비스 연결
            </p>
          </div>
          <div className="feature border-t-[0.5px] border-t-white">
            <p className="py-4 text-xl font-bold tracking-tight">
              의료 서비스 문의 응대 및 상담
            </p>
          </div>
        </div>
        <div className="col-span-full tablet:col-span-5">
          <div className="mx-auto h-[600px] w-[340px] bg-red-300"></div>
        </div>
        <div className="col-span-3 hidden text-left tablet:flex tablet:flex-col tablet:justify-center tablet:gap-[120px]">
          <div className="feature border-t-[0.5px] border-t-white">
            <p className="py-4 text-xl font-bold tracking-tight">진료예약</p>
          </div>
          <div className="feature border-t-[0.5px] border-t-white">
            <p className="py-4 text-xl font-bold tracking-tight">
              24/7 상시 대응
            </p>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
