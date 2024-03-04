/* eslint-disable tailwindcss/classnames-order */
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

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
];

export function LogoRails(props: LogoRailsProps) {
  return (
    <section className="relative my-20 overflow-x-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-200px),transparent_100%)]">
      <ul className="relative flex animate-infinite-x-scroll justify-between gap-16 ">
        {logoNames.map((logo) => (
          <div key={logo} className="relative z-0 h-12 min-w-[112px]">
            <picture>
              <Image fill src={`/images/logos/${logo}.svg`} alt={logo} />
            </picture>
          </div>
        ))}
      </ul>
    </section>
  );
}
