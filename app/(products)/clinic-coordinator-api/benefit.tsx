import { Icons } from "@/components/ui/icons";

import { BentoCard, BentoCardProps } from "./bento-card";
import { IconWithSpin } from "./icon-with-spin";

interface BenefitProps {
  icon: keyof typeof Icons;
  title: React.ReactNode;
  description: string;
  benefits: BentoCardProps[];
}

export function Benefit({ icon, title, description, benefits }: BenefitProps) {
  const Icon = Icons[icon];

  return (
    <div className="mx-auto max-w-7xl py-16 tablet:flex">
      <IconWithSpin className="mb-4 mr-2 tablet:mr-10 tablet:h-14 tablet:w-14">
        <Icon />
      </IconWithSpin>
      <div>
        <h1 className="text-xl font-semibold text-[#D1D7E1] tablet:text-3xl">
          {title}
        </h1>
        <p className="mt-2 max-w-lg text-base font-medium text-[#a1a1a1] tablet:text-base">
          {description}
        </p>
        <div className="mt-10 grid grid-cols-1 gap-10 tablet:grid-cols-2">
          {benefits.map((benefit) => (
            <BentoCard key={benefit.title} {...benefit} />
          ))}
        </div>
      </div>
    </div>
  );
}
