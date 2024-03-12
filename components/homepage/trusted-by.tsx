import Image from "next/image";

interface TrustedByProps {}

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

export function TrustedBy(props: TrustedByProps) {
  return (
    <section className="bg-[#fafafa] py-12 tablet:py-20">
      <div className="container flex flex-col items-center">
        <header>
          <h2 className="text-2xl font-bold tracking-tighter text-muted-foreground">
            Trusted By
          </h2>
        </header>
        <ul className="mb-5 mt-10 grid max-w-4xl grid-cols-2 gap-x-10 gap-y-6 tablet:grid-cols-4 desktop:grid-cols-5">
          {logoNames.map((name, index) => (
            <li
              key={name.replace(/\s+/g, "-").toLowerCase()}
              className="relative h-[43px] w-[112px]"
            >
              <Image
                src={`/images/logos/${name}.svg`}
                alt={name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
