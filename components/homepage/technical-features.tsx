/* eslint-disable tailwindcss/no-contradicting-classname */
import features from "@/fixtures/technical-features";

import { Section } from "@/components/section";
import { Icons } from "@/components/ui/icons";

interface TechnicalFeaturesProps {}

export function TechnicalFeatures(props: TechnicalFeaturesProps) {
  return (
    <Section>
      <div className="container flex flex-col items-center">
        <header>
          <h2 className="text-center text-headline2 font-extrabold tracking-[-1.5px] text-foreground">
            Skills and Competencies
          </h2>
        </header>
        <div className="mt-12 grid grid-cols-1 gap-6 tablet:mt-[72px] tablet:grid-cols-3">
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
  description: string;
}

function Feature({ icon, value, description, className }: FeatureCardProps) {
  const Icon = Icons[icon];

  return (
    <div className="flex flex-col gap-2 tablet:gap-4">
      <header className="flex flex-col gap-2 tablet:gap-4">
        <Icon className="h-8 w-8 stroke-[1.5px] text-secondary-foreground" />
        <h2 className="text-xl font-bold tracking-[-0.8px] text-card-foreground">
          {value}
        </h2>
      </header>
      <p className="text-pretty break-keep font-kr text-sm font-normal tracking-[-0.05px] text-[rgba(12,10,9,0.9)]">
        {description}
      </p>
    </div>
  );
}
