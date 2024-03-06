import { cn } from "@/lib/utils";

import { Section } from "../section";

interface RevolutionizeProps {}

const fixtures = [
  {
    title: "검증된 지식 기반의 고객 상담 제공",
    description:
      "의학 전문 지식, 고객의 상담 기록, 서비스 운영 정책 등을 바탕으로 편리한 의료 상담을 제공하세요",
    imgSrc: "/images/clinic/rev-1.svg",
  },
  {
    title: "맞춤형 추천을 통한 서비스 전환율 향상",
    description:
      "AI 병원코디네이터와의 상담 내용을 바탕으로 의료진, 컨텐츠 등 고객 맞춤형 추천을 제공하세요",
    imgSrc: "/images/clinic/rev-2.svg",
  },
  {
    title: "상담 로그를 활용한 서비스 개선",
    description:
      "AI 병원코디네이터와의 상담 내용을 바탕으로 고객의 만족도를 높일 수 있는 서비스를 기획하세요",
    imgSrc: "/images/clinic/rev-3.svg",
  },
];

export function Revolutionize(props: RevolutionizeProps) {
  return (
    <Section>
      <div className="container flex flex-col items-center">
        <header>
          {/* TODO: update tracking for headline if design is updated */}
          <h2 className="font-kr text-[30px] font-extrabold leading-[30px] tracking-[-1.6px] text-foreground">
            헬스케어 서비스의 경험을 혁신하세요
          </h2>
        </header>
        <div className="mt-12 grid grid-cols-3 gap-6 tablet:mt-[72px]">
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
        "relative flex w-full flex-col gap-6 overflow-hidden rounded-xl",
        className,
      )}
    >
      <div className="relative aspect-square h-full max-h-[240px] w-full overflow-hidden">
        <div
          className="absolute left-0 top-0 aspect-[inherit] h-full w-full"
          style={{
            background: `url(${imgSrc}) center center / contain no-repeat`,
          }}
        ></div>
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="font-kr text-lg font-bold tracking-[-0.6px] text-card-foreground">
          {title}
        </h3>
        <p className="text-pretty font-kr text-sm tracking-[-0.05px] text-secondary-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}
