import Link from "next/link";

import { ctaConfigV2 } from "@/config/site";

import { AIClinicCoordinatorHero } from "@/components/ai-clinic-coordinator/hero";
import { MobileScrollAnimation } from "@/components/ai-clinic-coordinator/mobile-scroll-animation";
import { WebScrollAnimation } from "@/components/ai-clinic-coordinator/web-scroll-animation";
import { FAQ } from "@/components/clinic-coordinator/faq";
import { ProductDemo } from "@/components/clinic-coordinator/product-demo";
import { Revolutionize } from "@/components/clinic-coordinator/revolutionize";
import { Trustful } from "@/components/clinic-coordinator/trustful";
import { CTA } from "@/components/cta";
import { Button } from "@/components/ui/button";

export default function AIClinicCoordinatorPage() {
  return (
    <>
      <AIClinicCoordinatorHero />
      <Revolutionize />
      <MobileScrollAnimation />
      <WebScrollAnimation />
      <Trustful />
      <FAQ />
      <CTA
        mainText={
          <h2 className="font-kr text-2xl font-extrabold tracking-[-1.5px] text-[#f1f1f1]">
            지금 바로 AI 병원코디네이터를
            <span className="block">채용해보세요</span>
          </h2>
        }
        button={
          <Button
            size="sm"
            className="place-self-start font-semibold tablet:place-self-auto"
            asChild
          >
            <Link href={ctaConfigV2.homepage.href} target="_blank">
              {ctaConfigV2.homepage.label}
            </Link>
          </Button>
        }
      />
    </>
  );
}
