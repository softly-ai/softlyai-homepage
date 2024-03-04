import features from "@/fixtures/technical-features";

import { Section } from "@/components/section";
import { Icons } from "@/components/ui/icons";

interface TechnicalFeaturesProps {}

export function TechnicalFeatures(props: TechnicalFeaturesProps) {
  return (
    <Section>
      <div className="container flex flex-col items-center">
        <header>
          <h2 className="text-headline3 font-extrabold text-foreground tablet:text-headline2">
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
        <Icon className="h-6 w-6 stroke-[1.2px] text-secondary-foreground tablet:h-8 tablet:w-8" />
        <h2 className="text-lg font-bold text-card-foreground tablet:text-headline3">
          {value}
        </h2>
      </header>
      <p className="text-pretty text-sm tracking-[0.1px] text-card-foreground/90">
        {description}
      </p>
    </div>
  );
}
