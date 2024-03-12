import Image from "next/image";

import { FadeIn } from "@/components/animated/fade-in";

const logoNames = [
  "trost",
  "arooo",
  "coocon",
  "vetflux",
  "ncp",
  "schmidt",
  "stonebridge",
  "smilegate",
  "google",
  "maru",
];

interface TrustedByProps {}

export function TrustedBy(props: TrustedByProps) {
  return (
    <FadeIn className="bg-black/50">
      <div className="container py-[80px]">
        <FadeIn>
          <h2 className="text-center text-lg font-semibold text-zinc-600">
            Trusted by
          </h2>
        </FadeIn>
        <div className="grid grid-cols-2 place-items-center gap-x-7 gap-y-6 pb-5 pt-10 tablet:grid-cols-4 desktop:mx-auto desktop:max-w-[800px] desktop:grid-cols-5">
          {logoNames.map((name, index) => (
            <FadeIn
              className="relative h-[43px] w-[112px]"
              key={name.replace(/\s+/g, "-").toLowerCase()}
              delay={0.02 * index}
            >
              <Image
                src={`/images/logos/${name}.svg`}
                alt={name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </FadeIn>
          ))}
        </div>
      </div>
    </FadeIn>
  );
}
