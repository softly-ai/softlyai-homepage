import { Icons } from "@/components/ui/icons";

import { Section } from "../section";

interface TrustfulProps {}

const fixtures = [
  {
    title: "안전한 데이터 관리",
    description:
      "AWS 보안 기술 적용, ISO 27001 인증 등을 통해 안전하게 고객의 데이터를 관리합니다.",
    icon: "shield",
  },
  {
    title: "전문적인 기술 지원",
    description:
      "원활한 API 사용을 위해 AI 전담 엔지니어를 배정하고, 관련 문의 대응 및 기술을 지원합니다.",
    icon: "award",
  },
] satisfies { icon: keyof typeof Icons; title: string; description: string }[];

export function Trustful(props: TrustfulProps) {
  return (
    <Section className="bg-[#f7f7f7]">
      <div className="container flex flex-col items-center">
        <header>
          <h2 className="text-pretty text-center text-headline4 font-extrabold tracking-[-1.5px] tablet:text-headline3">
            믿을 수 있는 데이터 보안과 안정적인 서비스
          </h2>
        </header>
        <div className="mx-auto mt-12 grid gap-12 tablet:mt-[72px] tablet:max-w-4xl tablet:grid-cols-2 tablet:gap-10">
          {fixtures.map((fixture) => (
            <Feature key={fixture.title} {...fixture} />
          ))}
        </div>
      </div>
    </Section>
  );
}

interface FeatureCardProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: keyof typeof Icons;
  title: string;
  description: string;
}

function Feature({ icon, title, description, className }: FeatureCardProps) {
  const Icon = Icons[icon];

  return (
    <div className="flex flex-col gap-4">
      <header className="flex items-center gap-3 tablet:flex-col tablet:items-start tablet:gap-4">
        <Icon className="h-7 w-7 stroke-[1.5px] text-muted-foreground tablet:h-8 tablet:w-8" />
        <p className="font-kr text-lg font-bold tracking-[-0.6px] text-card-foreground">
          {title}
        </p>
      </header>
      <p className="break-keep font-kr text-sm tracking-[-0.05px] text-secondary-foreground">
        {description}
      </p>
    </div>
  );
}
