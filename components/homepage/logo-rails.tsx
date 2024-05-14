"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface LogoRailsProps {}

const logoNames = [
  "trost",
  "aroo",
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
    <section className="container relative my-8 overflow-hidden [mask-image:_linear-gradient(to_right,rgba(0,0,0,0)5%,rgb(0,0,0)15%,rgb(0,0,0)85%,rgba(0,0,0,0)95%)] desktop:my-11">
      <div className="flex overflow-hidden">
        {/* For mobile */}
        <motion.div
          initial={{ translateX: "0%" }}
          animate={{ translateX: "-100%" }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="flex justify-between gap-5 px-3 tablet:hidden"
        >
          {logoNames.map((logo, index) => (
            <div
              className="relative z-0 h-[44px] w-[112px] opacity-70 tablet:w-[140px]"
              key={`${logo}_${index}`}
            >
              <Image
                style={{ objectFit: "contain" }}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
                fill
                quality={100}
                src={`/images/logos/mobile/${logo}.png`}
                alt={logo}
              />
            </div>
          ))}
        </motion.div>
        <motion.div
          initial={{ translateX: "0%" }}
          animate={{ translateX: "-100%" }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="flex justify-between gap-5 px-3 tablet:hidden"
        >
          {logoNames.map((logo, index) => (
            <div
              className="relative z-0 h-[44px] w-[112px] opacity-70 tablet:w-[140px]"
              key={`${logo}_${index}`}
            >
              <Image
                style={{ objectFit: "contain" }}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
                fill
                quality={100}
                src={`/images/logos/mobile/${logo}.png`}
                alt={logo}
              />
            </div>
          ))}
        </motion.div>

        {/* For tablet */}
        <motion.div
          initial={{ translateX: "0%" }}
          animate={{ translateX: "-100%" }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="hidden justify-between gap-5 px-3 tablet:flex"
        >
          {logoNames.map((logo, index) => (
            <div
              className="relative z-0 h-[44px] w-[112px] opacity-70 tablet:w-[140px]"
              key={`${logo}_${index}`}
            >
              <Image
                style={{ objectFit: "contain" }}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
                fill
                quality={100}
                src={`/images/logos/tablet/${logo}.png`}
                alt={logo}
              />
            </div>
          ))}
        </motion.div>
        <motion.div
          initial={{ translateX: "0%" }}
          animate={{ translateX: "-100%" }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="hidden justify-between gap-5 px-3 tablet:flex"
        >
          {logoNames.map((logo, index) => (
            <div
              className="relative z-0 h-[44px] w-[112px] opacity-70 tablet:w-[140px]"
              key={`${logo}_${index}`}
            >
              <Image
                style={{ objectFit: "contain" }}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
                fill
                quality={100}
                src={`/images/logos/tablet/${logo}.png`}
                alt={logo}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
