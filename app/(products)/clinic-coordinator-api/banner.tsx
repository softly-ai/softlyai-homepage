import Link from "next/link";

import { ctaConfig } from "@/config/site";

import { Spacer } from "@/components/spacer";
import { Button } from "@/components/ui/button";

interface BannerProps {}

export function Banner(props: BannerProps) {
  return (
    <div className="relative">
      <Spacer className="h-24" />
      <section className="space-y-8">
        <div className="text-group space-y-4 text-center tablet:space-y-7">
          <h2 className="text-4xl font-extrabold tracking-tight text-[#ededed] tablet:text-5xl tablet:leading-tight">
            Build in-app <br />
            AI Clinic Coordinator
          </h2>
          <p className="tracking-tight text-[#ededed]">
            온라인 의료 서비스를 위한 AI 코디네이터
          </p>
        </div>
        <div className="button-group flex justify-center">
          <Button size="lg" className="rounded-full" asChild>
            <Link href={ctaConfig.homepage.url} target="_blank">
              Request a demo
            </Link>
          </Button>
        </div>
      </section>
      <Spacer className="h-24" />
    </div>
  );
}
