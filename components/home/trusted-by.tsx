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
      <div className="container py-[60px]">
        <FadeIn>
          <h2 className="text-center text-lg font-semibold text-zinc-600">
            Trusted by
          </h2>
        </FadeIn>
        <div className="grid grid-cols-2 place-items-center gap-x-7 gap-y-6 pb-5 pt-10 tablet:grid-cols-4 desktop:mx-auto desktop:max-w-[800px] desktop:grid-cols-5">
          {logoNames.map((name, index) => (
            <FadeIn
              key={name.replace(/\s+/g, "-").toLowerCase()}
              delay={0.02 * index}
            >
              <Image
                src={`/logos/${name}.svg`}
                alt={name}
                width={112}
                height={42.56}
              />
            </FadeIn>
          ))}
        </div>
      </div>
    </FadeIn>
  );
}
