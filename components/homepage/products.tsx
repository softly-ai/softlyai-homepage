import Link from "next/link";

import { ctaConfigV2 } from "@/config/site";

import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";

interface ProductsProps {}

export function Products(props: ProductsProps) {
  return (
    <Section>
      <div className="container flex flex-col items-center">
        <header>
          {/* TODO: update tracking for headline if design is updated */}
          <h2 className="text-headline2 font-extrabold tracking-[-1.5px] text-foreground">
            Meet our products
          </h2>
        </header>
        <div className="mt-12 flex max-w-4xl flex-col gap-6 tablet:mt-[72px]">
          <ProductBento
            {...ctaConfigV2.products.aiClinicCoordinator}
            ctaText="Learn more"
            imgSrc="/images/product-3.svg"
            descriptions={[
              "디지털 헬스케어 서비스 내에 AI 병원코디네이터를 구축할 수 있도록 API 형태로 제공합니다",
              "의료 전문 지식, 서비스 운영 방침, 서비스 컨텐츠 등 주요 자료들을 바탕으로 고객 맞춤형 상담 환경을 구축합니다",
              "고객의 단순 문의 사항 응대부터 의료 기관 및 전문가 추천, 일정 예약 등 다양한 역할을 제공할 수 있습니다",
            ]}
          />

          <ProductBento
            {...ctaConfigV2.products.aiLookUp}
            ctaText="Try for free"
            imgSrc="/images/product-4.svg"
            descriptions={[
              "상장 기업 투자자, 자산운용사 등 투자 전문가들의 기업 분석을 위한 AI 어시스턴트입니다",
              "DART, EDGAR에 공시된 자료를 바탕으로 주석에 있는 정보까지 취득할 수 있습니다",
              "엑셀에서 바로 활용할 수 있는 형태로 추출할 수 있습니다",
            ]}
          />
        </div>
      </div>
    </Section>
  );
}

interface BentoProps {
  imgSrc: string;
  label: string;
  forWhom: string;
  href: string;
  ctaText: string;
  external: boolean;
  descriptions: string[];
}

function ProductBento({
  imgSrc,
  label,
  forWhom,
  href,
  external,
  ctaText,
  descriptions,
}: BentoProps) {
  return (
    <div className="w-full rounded-xl">
      <div className="grid h-full grid-cols-1 justify-between gap-0 tablet:grid-cols-2 tablet:gap-10 tablet:px-8">
        <div className="img-box flex-1">
          {imgSrc && (
            <div className="relative aspect-square h-full w-full">
              <div
                className="absolute left-0 top-0 aspect-[inherit] h-full w-full rounded-xl"
                style={{
                  background: `url(${imgSrc}) center center / cover no-repeat`,
                }}
              ></div>
            </div>
          )}
        </div>
        <div className="flex h-full flex-1 flex-col justify-between py-4 tablet:py-[52px]">
          <div className="flex shrink-0 flex-col gap-6">
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">
                {forWhom}
              </p>
              <h2 className="text-pretty text-headline3 font-extrabold tracking-[-0.15px] text-card-foreground">
                {label}
              </h2>
            </div>
            <ul className="ml-4 space-y-2">
              {descriptions.map((desc, i) => (
                <li
                  key={i}
                  // eslint-disable-next-line tailwindcss/no-contradicting-classname
                  className="list-outside list-disc text-pretty font-kr text-sm font-normal tracking-[-0.05px] text-[rgba(12,10,9,0.9)]"
                >
                  {desc}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 tablet:mt-0">
            <Button asChild size="sm" className="font-semibold">
              <Link target={external ? "_blank" : "_self"} href={href}>
                {ctaText}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
