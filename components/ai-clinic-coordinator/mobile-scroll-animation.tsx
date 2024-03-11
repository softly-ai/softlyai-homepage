"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import { Icons } from "@/components/ui/icons";

interface MobileScrollAnimationProps {}

const CARD_WIWDTH = 320;
const MARGIN = 16;
const CARD_SIZE = CARD_WIWDTH + MARGIN;

export function MobileScrollAnimation(props: MobileScrollAnimationProps) {
  const [offset, setOffset] = useState(0);

  const CARD_BUFFER = 1;
  const CAN_SWIPE_LEFT = offset < 0;
  const CAN_SWIPE_RIGHT =
    Math.abs(offset) < CARD_SIZE * (processes.length - CARD_BUFFER);

  function swipeLeft() {
    if (!CAN_SWIPE_LEFT) {
      return;
    }

    setOffset((prev) => (prev += CARD_SIZE));
  }

  function swipeRight() {
    if (!CAN_SWIPE_RIGHT) {
      return;
    }

    setOffset((prev) => (prev -= CARD_SIZE));
  }

  return (
    <section className="block py-16 tablet:hidden tablet:py-[88px]">
      <div className="flex flex-col items-center overflow-hidden">
        <header className="container">
          <h2 className="text-center text-headline5 font-bold tracking-[-1.6px] tablet:text-headline4 tablet:font-extrabold">
            AI 병원코디네이터를 경험해보세요
          </h2>
        </header>
        <div className="relative mt-12 w-full overflow-hidden px-[35px]">
          <motion.div
            style={{ x: offset }}
            className="flex gap-4 transition-transform duration-300"
          >
            {processes.map((process) => (
              <Card key={process.id} {...process} />
            ))}
          </motion.div>
          <>
            <motion.button
              type="button"
              initial={false}
              animate={{
                x: CAN_SWIPE_LEFT ? "0%" : "-150%",
              }}
              className="absolute left-2 top-1/2 z-30 flex items-center justify-center rounded-full bg-[rgba(0,0,0,0.5)] p-2 backdrop-blur-[1.5px]"
              onClick={(e) => {
                e.preventDefault();
                swipeLeft();
              }}
            >
              <Icons.chevronLeft className="h-6 w-6 stroke-[1.5px] text-white" />
            </motion.button>
            <motion.button
              type="button"
              initial={false}
              animate={{
                x: CAN_SWIPE_RIGHT ? "0%" : "150%",
              }}
              className="absolute right-2 top-1/2 z-30 flex  items-center justify-center rounded-full bg-[rgba(0,0,0,0.5)] p-2 backdrop-blur-[1.5px]"
              onClick={(e) => {
                e.preventDefault();
                swipeRight();
              }}
            >
              <Icons.chevronRight className="h-6 w-6 stroke-[1.5px] text-white" />
            </motion.button>
          </>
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
        <div className="relative aspect-square h-[440px] w-full overflow-hidden">
          <Image
            src={imgSrc}
            alt={title}
            priority
            fill
            style={{ objectFit: "cover" }}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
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
    imgSrc: "/images/clinic/scroll-1.png",
  },
  {
    id: 2,
    title: "고객 문의 응대",
    icon: "headphones",
    description:
      "고객응대 매뉴얼을 바탕으로 문의를 진행하며, 돌발 상황이나 불만 상황에 효과적으로 대응합니다",
    imgSrc: "/images/clinic/scroll-1.png",
  },
  {
    id: 3,
    title: "접수지 작성",
    icon: "edit",
    description: "다음과 같이 접수지의 내용이 작성됩니다",
    imgSrc: "/images/clinic/scroll-3.png",
  },
  {
    id: 4,
    title: "고객 문의 응대",
    icon: "headphones",
    description:
      "고객응대 매뉴얼을 바탕으로 문의를 진행하며, 돌발 상황이나 불만 상황에 효과적으로 대응합니다",
    imgSrc: "/images/clinic/scroll-4.png",
  },
  {
    id: 5,
    title: "의료기관 및 의료서비스 연계",
    icon: "cornerUpRight",
    description:
      "접수지 내용을 바탕으로 적합한 의료진 및 의료기관을 추천하거나 검증된 의학 컨텐츠를 제공합니다",
    imgSrc: "/images/clinic/scroll-5.png",
  },
  {
    id: 6,
    title: "진료 일정 확인 및 예약",
    icon: "calendarCheck",
    description:
      "의료진의 예약 가능한 시간을 바탕으로 고객과 일정을 조율하고 확인된 일시로 예약을 진행합니다",
    imgSrc: "/images/clinic/scroll-6.png",
  },
] as CardProps[];
