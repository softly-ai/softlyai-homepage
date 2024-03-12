import Link from "next/link";

import { ctaConfigV2 } from "@/config/site";

import { Button } from "@/components/ui/button";

interface CTAProps {
  text: React.ReactNode;
  buttonText: string;
  href: string;
  external: boolean;
}

export function CTA(props: CTAProps) {
  return (
    <section className="container py-12 pb-[120px] tablet:pb-[140px] tablet:pt-[92px] ">
      <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-black px-20 py-14 text-white tablet:flex-row tablet:gap-0 tablet:px-28 tablet:py-[77px]">
        <h2 className="max-w-lg text-pretty text-2xl font-bold leading-10 tracking-tighter tablet:text-[28px]">
          {props.text}
        </h2>
        <Button
          className="hidden h-auto rounded-full px-6 py-2 text-sm font-semibold leading-[23px] tablet:block"
          asChild
        >
          <Link target="_blank" href={ctaConfigV2.homepage.href}>
            {ctaConfigV2.homepage.label}
          </Link>
        </Button>
      </div>
    </section>
  );
}
