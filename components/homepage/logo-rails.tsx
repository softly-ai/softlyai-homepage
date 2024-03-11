"use client";

import Image from "next/image";
import { motion } from "framer-motion";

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
  "lkpartners",
  "shinwoo",
  "vision",
  "gfs",
  "maru",
];

export function LogoRails(props: LogoRailsProps) {
  return (
    <section className="container relative my-14 overflow-hidden [mask-image:_linear-gradient(to_right,rgba(0,0,0,0)0%,rgb(0,0,0)8%,rgb(0,0,0)92%,rgba(0,0,0,0)100%)] tablet:my-20">
      <div className="flex overflow-hidden">
        <motion.div
          initial={{ translateX: "0%" }}
          animate={{ translateX: "-100%" }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex justify-between gap-12 px-6"
        >
          {logoNames.map((logo, index) => (
            <div
              className="relative z-0 h-[32.45px] min-w-[112px] opacity-70 tablet:h-[42.56px]"
              key={`${logo}_${index}`}
            >
              <Image
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
                fill
                quality={100}
                src={`/images/logos/${logo}.svg`}
                alt={logo}
              />
            </div>
          ))}
        </motion.div>
        <motion.div
          initial={{ translateX: "0%" }}
          animate={{ translateX: "-100%" }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex justify-between gap-12 px-6"
        >
          {logoNames.map((logo, index) => (
            <div
              className="relative z-0 h-[32.45px] min-w-[112px] opacity-70 tablet:h-[42.56px]"
              key={`${logo}_${index}`}
            >
              <Image
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
                fill
                quality={100}
                src={`/images/logos/${logo}.svg`}
                alt={logo}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
