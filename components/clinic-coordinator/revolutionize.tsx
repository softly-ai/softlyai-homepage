import Image from "next/image";

import { cn } from "@/lib/utils";

import { Section } from "@/components/section";

interface RevolutionizeProps {}

const fixtures = [
  {
    title: "검증된 지식 기반으로 상담 제공",
    description:
      "의학 전문 지식, 서비스 운영 정책 등을 바탕으로 편리하고 안전한 진료 상담을 제공하세요",
    imgSrc: "/images/clinic/rev-1.png",
  },
  {
    title: "맞춤형 서비스 추천을 통한 전환율 향상",
    description:
      "AI 병원코디네이터와의 상담 내용을 바탕으로 의료진, 컨텐츠 등 고객 맞춤형 서비스를 제공하세요",
    imgSrc: "/images/clinic/rev-2.png",
  },
  {
    title: "상담 로그를 활용한 서비스 개선",
    description:
      "AI 병원코디네이터와의 상담 내용을 바탕으로 고객의 만족도를 높일 수 있는 서비스를 기획하세요",
    imgSrc: "/images/clinic/rev-3.png",
  },
];

export function Revolutionize(props: RevolutionizeProps) {
  return (
    <Section>
      <div className="container flex flex-col items-center">
        <header>
          <h2 className="tablet:text-headline4 text-center text-7 font-bold tablet:font-extrabold">
            헬스케어 서비스의 경험을 혁신하세요
          </h2>
        </header>
        <div className="mt-[40px] grid gap-5 tablet:mt-[72px] tablet:grid-cols-3 tablet:gap-6">
          {fixtures.map((fixture) => (
            <BentoCard key={fixture.title} {...fixture} />
          ))}
        </div>
      </div>
    </Section>
  );
}

interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  imgSrc: string;
}
function BentoCard({ title, description, imgSrc, className }: BentoCardProps) {
  return (
    <div
      className={cn(
        "relative mb-4 flex w-full flex-col gap-4 tablet:mb-0",
        className,
      )}
    >
      <div className="relative aspect-square h-[240px] w-full overflow-hidden rounded-xl bg-[#fcfcfc] shadow-4">
        <Image
          className="!h-auto transition-transform group-hover:scale-110"
          src={imgSrc}
          quality={100}
          alt={title}
          fill
        />
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="text-4 font-bold text-foreground">{title}</h3>
        <p className="text-pretty text-2 text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}
