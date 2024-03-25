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
      <div className="container flex flex-col items-center">
        <header>
          <h2 className="text-center text-headline4 font-extrabold tracking-[-1.5px] tablet:text-headline3">
            Skills and competencies
          </h2>
        </header>
        <div className="mt-12 grid grid-cols-1 gap-12 tablet:mt-[72px] tablet:grid-cols-3 tablet:gap-6">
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
    <div className="flex flex-col gap-4">
      <header className="flex items-center gap-3 tablet:flex-col tablet:items-start tablet:gap-4">
        <Icon className="h-7 w-7 stroke-[1.5px] text-secondary-foreground tablet:h-8 tablet:w-8" />
        <h2 className="text-xl font-bold tracking-[-0.8px] text-card-foreground">
          {value}
        </h2>
      </header>
      <div className="flex flex-col space-y-2">
        {descriptions.map((description) => (
          <div key={description} className="flex items-start">
            <Icons.check className="mr-2 mt-1 inline max-h-3 min-h-3 min-w-3 max-w-3 stroke-[3px] font-bold text-muted-foreground" />
            <p className="text-pretty font-kr text-sm tracking-[-0.05px] text-secondary-foreground">
              {description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
