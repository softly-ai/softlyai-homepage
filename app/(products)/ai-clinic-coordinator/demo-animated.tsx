"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import { cn } from "@/lib/utils";

interface DemoAnimatedProps {}

export function DemoAnimated(props: DemoAnimatedProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLHeadingElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const headerSize = useTransform(scrollYProgress, [0, 0.6], [1, 0.8]);

  return (
    <section
      ref={sectionRef}
      className={cn(
        "py-12 pb-[120px] tablet:pb-[140px] tablet:pt-[92px]",
        "h-[140vh]",
      )}
    >
      <div className="container flex flex-col items-center">
        <header>
          <motion.h2
            ref={headerRef}
            style={{ scale: headerSize }}
            className="my-12 text-3xl font-bold tracking-tighter tablet:text-5xl"
          >
            AI 병원코디네이터를 경험해보세요
          </motion.h2>
        </header>
      </div>
    </section>
  );
}
