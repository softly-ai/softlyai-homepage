/* eslint-disable tailwindcss/no-contradicting-classname */
import features from "@/fixtures/technical-features";

import { Section } from "@/components/section";
import { Icons } from "@/components/ui/icons";

interface SkillsAndCompetenciesProps {}

export interface Feature {
  icon: keyof typeof Icons;
  value: string;
  descriptions: string[];
}

export function SkillsAndCompetencies(props: SkillsAndCompetenciesProps) {
  return (
    <Section>
      <div className="container flex flex-col items-center gap-7 tablet:gap-10">
        <header>
          <h2 className="text-center text-7 font-extrabold tablet:text-8">
            Skills and competencies
          </h2>
        </header>
        <div className="grid grid-cols-1 gap-5 tablet:grid-cols-3">
          {features.map((feature, index) => (
            <Feature key={feature.value} {...feature} />
          ))}
        </div>
      </div>
    </Section>
  );
}

interface FeatureCardProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: keyof typeof Icons;
  value: string;
  descriptions: string[];
}

function Feature({ icon, value, descriptions, className }: FeatureCardProps) {
  const Icon = Icons[icon];

  return (
    <div className="flex flex-col gap-4 pb-4">
      <header className="flex items-center gap-3 tablet:flex-col tablet:items-start tablet:gap-4">
        <Icon className="size-8 stroke-[1.6px] text-muted-foreground" />
        <h2 className="text-5 font-bold text-foreground">{value}</h2>
      </header>
      <div className="space-y-2">
        {descriptions.map((description) => (
          <div key={description} className="flex">
            <Icons.check className="size-5 shrink-0 stroke-1 py-1 pr-2 text-muted-foreground" />
            <p className="text-pretty text-2 text-muted-foreground">
              {description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
