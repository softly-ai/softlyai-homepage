import Link from "next/link";

import { ctaConfigV2 } from "@/config/site";

import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";

interface AIClinicCoordinatorHeroProps {}

export function AIClinicCoordinatorHero(props: AIClinicCoordinatorHeroProps) {
  return (
    <Section className="pb-14 pt-20 tablet:pb-20 tablet:pt-[120px]">
      <div className="container flex flex-col items-center">
        <div className="text-group">
          <h2 className="text-balance text-center text-headline2 font-extrabold tracking-[-1.5px] tablet:text-headline1">
            Build in-app <span className="block">AI Clinic Coordinator</span>
          </h2>
          <p className="mt-5 text-balance text-center tablet:mt-6">
            디지털 헬스케어 서비스를 위한 AI 병원코디네이터
          </p>
        </div>
        <div className="mt-9 tablet:mt-10">
          <Button size="sm" asChild className="font-semibold">
            <Link target="_blank" href={ctaConfigV2.homepage.href}>
              {ctaConfigV2.homepage.label}
            </Link>
          </Button>
        </div>
      </div>
      <div className="container mt-14 justify-center gap-[36px] tablet:mt-20 tablet:flex tablet:justify-between">
        <div className="hidden flex-col items-end justify-center tablet:flex tablet:gap-[143px]">
          <div className="w-[132px] border-t-[1.5px] text-end">
            <p className="mt-2.5 font-kr text-lg font-bold tracking-[-0.6px]">
              접수지 작성
            </p>
          </div>
          <div className="w-[228px] border-t-[1.5px] text-end">
            <p className="mt-2.5 font-kr text-lg font-bold tracking-[-0.6px]">
              의료서비스 정보 제공
            </p>
          </div>
          <div className="w-[208px] border-t-[1.5px] text-end">
            <p className="mt-2.5 font-kr text-lg font-bold tracking-[-0.6px]">
              진료 관련 문의 응대
            </p>
          </div>
        </div>
        <div className="flex flex-col">
          <video
            src="/videos/product-api-main.mov" // Update this path to your video file
            autoPlay
            loop
            muted
            playsInline
            className="mx-auto h-[600px] w-[340px] rounded-xl border-[1.2px] shadow-[0_0_20.5px_0_rgba(0,0,0,0.1)]" // Adjust as necessary for your layout
          >
            Your browser does not support the video tag.
          </video>
        </div>
        <div className="hidden flex-col items-start justify-center tablet:flex tablet:gap-[153px]">
          <div className="w-[172px] border-t-[1.5px]">
            <p className="mt-2.5 font-kr text-lg font-bold tracking-[-0.6px]">
              24/7 상시 대응
            </p>
          </div>
          <div className="w-[250px] border-t-[1.5px]">
            <p className="mt-2.5 font-kr text-lg font-bold tracking-[-0.6px]">
              진료 일정 확인 및 예약
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
