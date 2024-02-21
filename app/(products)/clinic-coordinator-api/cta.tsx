import Link from "next/link";

import { FadeIn } from "@/components/animated/fade-in";
import { Button } from "@/components/ui/button";

import { Section } from "./section";

interface CTAProps {}

export function CTA(props: CTAProps) {
  return (
    <Section>
      <FadeIn className="flex flex-col items-center justify-between gap-8 rounded border px-4 py-10 tablet:flex-row tablet:px-32 tablet:py-20">
        <h2 className="max-w-xl text-pretty text-center text-2xl font-semibold text-white tablet:text-left tablet:text-4xl">
          지금 바로 AI 의료코디네이터를 채용해보세요
        </h2>
        <Button
          className="rounded-full px-10 font-bold tracking-tight tablet:text-xl"
          size="lg"
          asChild
        >
          <Link target={"_blank"} href={"#"}>
            데모 요청하기
          </Link>
        </Button>
      </FadeIn>
    </Section>
  );
}
