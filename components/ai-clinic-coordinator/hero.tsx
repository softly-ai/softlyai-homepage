import Link from "next/link";

import { ctaConfigV2 } from "@/config/site";

import { Button } from "../ui/button";

interface AIClinicCoordinatorHeroProps {}

export function AIClinicCoordinatorHero(props: AIClinicCoordinatorHeroProps) {
  return (
    <section className="pb-20 pt-[120px]">
      <div className="container flex flex-col items-center">
        <div className="text-group mt-10">
          <h2 className="max-w-2xl text-balance text-center text-headline1 font-extrabold">
            Build in-app AI <span className="block">Clinic Coordinator</span>
          </h2>
          <p className="mt-6 text-center font-kr text-base">
            디지털 헬스케어 서비스를 위한 AI 병원코디네이터
          </p>
        </div>
        <div className="mt-10">
          <Button size="sm" asChild className="font-bold">
            <Link href={ctaConfigV2.homepage.href}>
              {ctaConfigV2.homepage.label}
            </Link>
          </Button>
        </div>
      </div>
      <div className="container mt-20 flex justify-between gap-[60px]">
        <div className="flex flex-col items-end justify-around">
          <div className="w-[132px] border-t-[1.5px] text-end">
            <p className="mt-2.5 font-kr text-lg font-bold tracking-[-0.6px]">
              접수지 작성
            </p>
          </div>
          <div className="w-[266px] border-t-[1.5px] text-end">
            <p className="mt-2.5 font-kr text-lg font-bold tracking-[-0.6px]">
              의료기관 및 의료서비스 연계
            </p>
          </div>
          <div className="w-[162px] border-t-[1.5px] text-end">
            <p className="mt-2.5 font-kr text-lg font-bold tracking-[-0.6px]">
              고객 문의 응대
            </p>
          </div>
        </div>
        <div className="flex flex-col">
          <img src="/images/products/main-video.svg" alt="hero" />
        </div>
        <div className="flex flex-col items-start justify-around">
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
    </section>
  );
}
