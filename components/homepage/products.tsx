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
          <h2 className="text-headline3 font-extrabold text-foreground tablet:text-headline2">
            Meet our products
          </h2>
        </header>
        <div className="mt-12 flex max-w-4xl flex-col gap-6 tablet:mt-[72px]">
          <ProductBento
            {...ctaConfigV2.products.aiClinicCoordinator}
            ctaText="Learn more"
            imgSrc="/images/product-3.png"
          />

          <ProductBento
            {...ctaConfigV2.products.aiLookUp}
            ctaText="Try for free"
            imgSrc="/images/product-4.png"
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
}

function ProductBento({
  imgSrc,
  label,
  forWhom,
  href,
  external,
  ctaText,
}: BentoProps) {
  return (
    <div className="w-full rounded-xl">
      <div className="grid h-full grid-cols-1 justify-between gap-0 px-8 tablet:grid-cols-2 tablet:gap-10">
        <div className="img-box flex-1">
          {imgSrc && (
            <div className="relative aspect-1 h-full w-full">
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
              <h2 className="text-pretty text-xl font-extrabold tablet:text-headline3">
                {label}
              </h2>
            </div>
            <ul className="ml-4 space-y-2">
              <li className="list-outside list-disc text-pretty text-xs font-light text-secondary-foreground/90 tablet:text-sm">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                Repellendus neque ducimus iure?
              </li>
              <li className="list-outside list-disc text-pretty text-xs font-light text-secondary-foreground/90 tablet:text-sm">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                Repellendus neque ducimus iure?
              </li>
              <li className="list-outside list-disc text-pretty text-xs font-light text-secondary-foreground/90 tablet:text-sm">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                Repellendus neque ducimus iure?
              </li>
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
