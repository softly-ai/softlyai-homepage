import Image from "next/image";

import { Product } from "@/components/product";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";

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

export default function Home() {
  return (
    <>
      <section className="bg-black">
        <div className="container space-y-11 py-40 text-center desktop:space-y-14 desktop:py-[280px]">
          <div className="inline-flex rounded-full border border-zinc-800/50 bg-zinc-900/70 px-5 py-2.5 ">
            <p className="text-sm leading-[14px] text-zinc-300">
              1.5 better than <span className="text-yellow-300/90">OpenAI</span>{" "}
              !
            </p>
          </div>
          <div className="text-box flex flex-col gap-7 desktop:gap-8">
            <h2 className="text-5xl font-bold text-white desktop:text-7xl">
              We build <br />
              <span className="text-yellow-400">AI Junior Employees</span>
            </h2>
            <p className="text-base leading-6 text-zinc-200 desktop:text-xl desktop:leading-7">
              Start an information-intensive and engaging conversation <br />{" "}
              with your custom AI
            </p>
          </div>
          <div className="button-box flex flex-col items-center justify-center gap-3 tablet:flex-row">
            <Button className="group w-[240px] bg-zinc-800 font-medium text-zinc-200 hover:bg-zinc-800/80 desktop:text-lg">
              For Investors{" "}
              <Icons.arrowRight
                className="h-4 w-4 translate-x-2  text-zinc-400 transition-transform group-hover:translate-x-3 group-active:translate-x-2.5
"
              />
            </Button>
            <Button className="group w-[240px] bg-zinc-800 font-medium text-zinc-200 hover:bg-zinc-800/80 desktop:text-lg">
              For CRM Specialists{" "}
              <Icons.arrowRight className="h-4 w-4 translate-x-2  text-zinc-400 transition-transform group-hover:translate-x-3 group-active:translate-x-2.5" />
            </Button>
          </div>
        </div>
      </section>
      <section className="container space-y-12 py-[100px] desktop:space-y-20 desktop:py-[140px]">
        <header>
          <h2 className="text-center text-3xl font-semibold text-zinc-300 desktop:text-[40px]">
            Meet Our Products
          </h2>
        </header>
        <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2">
          <Product title="AI.LookUp" description="For Investors" comingSoon />
          <Product title="AI.Chat API" description="For CRM Specialists" />
        </div>
      </section>
      <section className="bg-black/50">
        <div className="container py-[60px]">
          <header>
            <h2 className="text-center text-lg font-semibold text-zinc-600">
              Trusted by
            </h2>
          </header>
          <div className="grid grid-cols-2 place-items-center gap-x-7 gap-y-6 pb-5 pt-10 tablet:grid-cols-4 desktop:mx-auto desktop:max-w-[800px] desktop:grid-cols-5">
            {logoNames.map((name) => (
              <Image
                src={`/logos/${name}.svg`}
                alt={name}
                width={112}
                height={42.56}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
