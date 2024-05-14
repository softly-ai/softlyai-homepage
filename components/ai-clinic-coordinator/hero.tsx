import Link from "next/link";

import { ctaConfigV2 } from "@/config/site";

import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";

interface AIClinicCoordinatorHeroProps {}

export function AIClinicCoordinatorHero(props: AIClinicCoordinatorHeroProps) {
  return (
    <Section className="py-11 tablet:pb-20 tablet:pt-13">
      <div className="container flex flex-col items-center gap-6 tablet:gap-7">
        <div className="text-group space-y-4 tablet:space-y-5">
          <h2 className="text-balance text-center text-[40px] font-extrabold leading-[44px] tracking-[-0.2px] text-foreground tablet:text-9">
            Build in-app <span className="block">AI Clinic Coordinator</span>
          </h2>
          <p className="text-balance text-center text-3 text-foreground tablet:mt-6">
            디지털 헬스케어 서비스를 위한 AI 병원코디네이터
          </p>
        </div>
        <Button asChild className="font-semibold">
          <Link target="_blank" href={ctaConfigV2.homepage.href}>
            {ctaConfigV2.homepage.label}
          </Link>
        </Button>
      </div>
      <div className="container mt-9 justify-center gap-9 tablet:mt-11 tablet:flex tablet:justify-between">
        <div className="hidden flex-col items-end justify-center tablet:flex tablet:w-[266px] tablet:gap-[143px]">
          <div className="w-[132px] border-t-[1px] border-border text-end">
            <p className="mt-2 text-4 font-bold">접수지 작성</p>
          </div>
          <div className="w-[228px] border-t-[1.5px] border-border text-end">
            <p className="mt-2 text-4 font-bold">의료서비스 정보 제공</p>
          </div>
          <div className="w-[208px] border-t-[1.5px] border-border text-end">
            <p className="mt-2 text-4 font-bold">진료 관련 문의 응대</p>
          </div>
        </div>
        <div className="mx-auto block h-auto max-h-[596px] w-auto max-w-[340px] rounded-5 shadow-5">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full rounded-5 object-contain"
          >
            <source
              src="/videos/api-hero-animation.mov" // Update this path to your video file
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </div>
        <div className="hidden flex-col items-start justify-center tablet:flex tablet:w-[266px] tablet:gap-[153px]">
          <div className="w-[172px] border-t-[1px] border-border">
            <p className="mt-2 text-4 font-bold">24/7 상시 대응</p>
          </div>
          <div className="w-[250px] border-t-[1px] border-border">
            <p className="mt-2 text-4 font-bold">진료 일정 확인 및 예약</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
