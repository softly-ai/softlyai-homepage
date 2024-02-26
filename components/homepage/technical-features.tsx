import features from "@/fixtures/technical-features";

import { Icons } from "@/components/ui/icons";

interface TechnicalFeaturesProps {}

export function TechnicalFeatures(props: TechnicalFeaturesProps) {
  return (
    <section className="py-12 pb-[120px] tablet:py-20 tablet:pb-[140px]">
      <div className="container flex flex-col items-center">
        <header>
          <h2 className="my-12 text-3xl font-bold tracking-tighter tablet:text-5xl">
            Technical Features
          </h2>
        </header>
        <div className="my-12 grid grid-cols-1 gap-6 tablet:grid-cols-2">
          {features.map((feature, index) => (
            <Feature key={feature.value} {...feature} />
          ))}
        </div>
      </div>
    </section>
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
    <div className="flex gap-7 rounded-[20px] border-2 bg-[#fafafa] p-9">
      <div className="hidden items-center justify-center self-start rounded-xl border-2 bg-white p-3.5 tablet:flex">
        <Icon className="h-6 w-6" />
      </div>
      <div className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight text-card-foreground">
          {value}
        </h2>
        <p className="text-pretty text-sm text-card-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}
