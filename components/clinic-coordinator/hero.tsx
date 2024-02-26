import Link from "next/link";

import { ctaConfigV2 } from "@/config/site";

import { Button } from "@/components/ui/button";

interface ClinicCoordinatorHeroProps {}

export function ClinicCoordinatorHero(props: ClinicCoordinatorHeroProps) {
  return (
    <section className="relative min-h-[calc(100svh-80px)] py-12 tablet:py-20">
      <span
        className="gradients_glow gradients_glowConic absolute top-[-500px] z-10 max-w-full rounded-full opacity-[0.15] dark:opacity-20"
        style={{
          width: "1000px",
          height: "1000px",
        }}
      />
      <div className="absolute top-0 z-10 h-20 w-full bg-gradient-to-b from-white to-transparent dark:from-black" />
      <div className="container flex flex-col items-center">
        <div className="text-group mt-10">
          <h2 className="text-balance bg-gradient-to-b from-[rgba(0,0,0,0.8)] to-[#000] bg-clip-text text-center text-4xl font-extrabold tracking-tighter text-transparent tablet:max-w-4xl tablet:text-7xl">
            Build in-app <br />
            AI Clinic Coordinator
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-balance text-center tracking-tight tablet:text-xl">
            디지털 헬스케어 서비스를 위한 AI 병원코디네이터
          </p>
        </div>
        <div className="button-group z-30 mt-[60px] text-center">
          <Button
            size="lg"
            className="h-auto rounded-full px-7 py-4 text-xl font-semibold"
            asChild
          >
            <Link target="_blank" href={ctaConfigV2.homepage.href}>
              {ctaConfigV2.homepage.label}
            </Link>
          </Button>
        </div>
      </div>
      <div className="container mt-20 grid w-full tablet:grid-cols-11">
        <div className="col-span-3 hidden text-right tablet:flex tablet:flex-col tablet:justify-center tablet:gap-[120px]">
          <div className="feature border-t border-t-[#e7e5e4]">
            <p className="py-4 text-[28px] font-bold tracking-tight text-muted-foreground">
              진단서 작성
            </p>
          </div>
          <div className="feature border-t border-t-[#e7e5e4]">
            <p className="py-4 text-[28px] font-bold tracking-tight text-muted-foreground">
              가장 적합한 의료 서비스 연결
            </p>
          </div>
          <div className="feature border-t border-t-[#e7e5e4]">
            <p className="py-4 text-[28px] font-bold tracking-tight text-muted-foreground">
              의료 서비스 문의 응대 및 상담
            </p>
          </div>
        </div>
        <div className="col-span-full tablet:col-span-5">
          <div className="mx-auto h-[600px] w-[340px] bg-red-300"></div>
        </div>
        <div className="col-span-3 hidden text-left tablet:flex tablet:flex-col tablet:justify-center tablet:gap-[120px]">
          <div className="feature border-t border-t-[#e7e5e4]">
            <p className="py-4 text-[28px] font-bold tracking-tight text-muted-foreground">
              진료예약
            </p>
          </div>
          <div className="feature border-t border-t-[#e7e5e4]">
            <p className="py-4 text-[28px] font-bold tracking-tight text-muted-foreground">
              24/7 상시 대응
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
