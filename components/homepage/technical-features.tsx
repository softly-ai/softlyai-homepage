import features from "@/fixtures/technical-features";

import { Icons } from "@/components/ui/icons";

interface TechnicalFeaturesProps {}

export function TechnicalFeatures(props: TechnicalFeaturesProps) {
  return (
    <section className="pb-20">
      <div className="container flex flex-col items-center">
        <header>
          <h2 className="mb-16 mt-20 text-[34px] font-extrabold tracking-[-0.035em]">
            Skills and Competencies
          </h2>
        </header>
        <div className="grid grid-cols-1 gap-6 tablet:grid-cols-3">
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
    <div className="flex flex-col gap-2 rounded-[20px]">
      <Icon className="h-8 w-8 stroke-[1.2px]" />
      <h2 className="text-pretty text-2xl font-extrabold leading-10 tracking-tight">
        {value}
      </h2>
      <p className="text-pretty break-keep text-sm tracking-[0.1px] text-secondary-foreground/80">
        {description}
      </p>
    </div>
  );
}

// interface FeatureCardProps extends React.HTMLAttributes<HTMLDivElement> {
//   icon: keyof typeof Icons;
//   value: string;
//   description: string;
// }

// function Feature({ icon, value, description, className }: FeatureCardProps) {
//   const Icon = Icons[icon];

//   return (
//     <div className="flex gap-7 rounded-[20px] bg-[#f7f7f7] p-9">
//       <div className="hidden items-center justify-center self-start rounded-xl bg-white p-3.5 shadow tablet:flex">
//         <Icon className="h-6 w-6" />
//       </div>
//       <div className="w-full space-y-4">
//         <h2 className="text-[28px] font-bold tracking-tight text-card-foreground">
//           {value}
//         </h2>
//         <p className="text-pretty text-sm text-card-foreground">
//           {description}
//         </p>
//       </div>
//     </div>
//   );
// }
