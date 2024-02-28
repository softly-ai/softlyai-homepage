"use client";

import { useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";

interface LogoRailsProps {}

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

export function LogoRails(props: LogoRailsProps) {
  useEffect(() => {}, []);

  return (
    <section className="relative my-20">
      <div className="absolute top-1/2 z-10 h-[200px] w-[100px] -translate-y-1/2 " />
      <div className="absolute right-0 top-1/2 z-10 h-[200px] w-[100px] -translate-y-1/2 " />
      <div className="flex justify-between gap-20 overflow-hidden">
        {logoNames.map((logo) => (
          <div className="relative block h-[43px] w-[116px] max-w-[146px] shrink-0 overflow-hidden transition-all">
            <picture>
              <Image src={`/images/logos/${logo}.svg`} alt={logo} fill />
            </picture>
          </div>
        ))}
      </div>
    </section>
  );
}
