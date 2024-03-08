"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

import { Icons } from "@/components/ui/icons";

interface MobileScrollAnimationProps {}

export function MobileScrollAnimation(props: MobileScrollAnimationProps) {
  const target = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-85%"]);

  return (
    <section
      ref={target}
      className="relative block h-[400vh] py-16 tablet:hidden tablet:py-[88px]"
    >
      <div className="container sticky top-[calc(64px+20px)] flex h-[calc(100vh-64px-20px)] flex-col items-center overflow-hidden">
        <header>
          <h2 className="text-center text-headline5 font-bold tracking-[-1.6px] tablet:text-headline4 tablet:font-extrabold">
            AI 병원코디네이터를 경험해보세요
          </h2>
        </header>
        <div className="mt-12 w-full">
          <motion.div style={{ x }} className="flex w-fit gap-6">
            {processes.map((process) => (
              <Card key={process.id} {...process} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface CardProps {
  id: number;
  title: string;
  description: string;
  icon: keyof typeof Icons;
  imgSrc: string;
}

function Card({ title, description, icon, imgSrc }: CardProps) {
  const Icon = Icons[icon];

  return (
    <div className="h-[580px] w-[320px] rounded-xl bg-[#f7f7f7] p-4 shadow-[0_0_4px_0_rgba(0,0,0,0.15)]">
      <header className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border bg-muted">
          <Icon className="h-5 w-5 stroke-[1.5px]" />
        </div>
        <h2 className="font-kr text-lg font-bold tracking-[-0.6px]">{title}</h2>
      </header>
      <div className="mt-4 flex flex-col gap-4">
        <p className="min-h-10 font-kr text-sm tracking-[-0.05px] text-secondary-foreground">
          {description}
        </p>
        <div className="relative aspect-square h-[426px] w-full overflow-hidden">
          <Image src={imgSrc} alt={title} fill />
        </div>
      </div>
    </div>
  );
}

const processes = [
  {
    id: 1,
    title: "접수지 작성",
    icon: "edit",
    description: "다음과 같이 접수지의 내용이 작성됩니다",
    imgSrc: "/images/clinic/scroll-1.svg",
  },
  {
    id: 2,
    title: "고객 문의 응대",
    icon: "headphones",
    description:
      "고객응대 매뉴얼을 바탕으로 문의를 진행하며, 돌발 상황이나 불만 상황에 효과적으로 대응합니다",
    imgSrc: "/images/clinic/scroll-1.svg",
  },
  {
    id: 3,
    title: "접수지 작성",
    icon: "edit",
    description: "다음과 같이 접수지의 내용이 작성됩니다",
    imgSrc: "/images/clinic/scroll-3.svg",
  },
  {
    id: 4,
    title: "고객 문의 응대",
    icon: "headphones",
    description:
      "고객응대 매뉴얼을 바탕으로 문의를 진행하며, 돌발 상황이나 불만 상황에 효과적으로 대응합니다",
    imgSrc: "/images/clinic/scroll-4.svg",
  },
  {
    id: 5,
    title: "의료기관 및 의료서비스 연계",
    icon: "cornerUpRight",
    description:
      "접수지 내용을 바탕으로 적합한 의료진 및 의료기관을 추천하거나 검증된 의학 컨텐츠를 제공합니다",
    imgSrc: "/images/clinic/scroll-5.svg",
  },
  {
    id: 6,
    title: "진료 일정 확인 및 예약",
    icon: "calendarCheck",
    description:
      "접수지 내용을 바탕으로 적합한 의료진 및 의료기관을 추천하거나 검증된 의학 컨텐츠를 제공합니다",
    imgSrc: "/images/clinic/scroll-6.svg",
  },
] as CardProps[];
