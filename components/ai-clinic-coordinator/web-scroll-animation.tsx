"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { LucideProps } from "lucide-react";

import { cn } from "@/lib/utils";

import { Icons } from "@/components/ui/icons";

interface WebScrollAnimationProps {}

export function WebScrollAnimation(props: WebScrollAnimationProps) {
  const target = useRef<HTMLDivElement | null>(null);
  const chatScrollTarget = useRef<HTMLDivElement | null>(null);
  const [intakeOrder, setIntakeOrder] = useState(0);
  const [latestMessageType, setLatestMessageType] = useState<ActionType | "">(
    "",
  );

  const [visibleMessageCount, setVisibleMessageCount] = useState(0);

  const { scrollYProgress } = useScroll({ target });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const newCount = Math.min(
      messages.length,
      Math.floor(progress * 1.1 * messages.length),
    );

    setVisibleMessageCount(() => newCount);
  });

  useEffect(() => {
    // This function scrolls the chat container to its bottom
    const scrollToBottom = () => {
      if (chatScrollTarget.current) {
        const { current: element } = chatScrollTarget;
        element.scrollTo({
          top: element.scrollHeight,
          behavior: "smooth",
        });
      }
    };

    // Call scrollToBottom whenever visibleMessageCount changes
    scrollToBottom();
  }, [visibleMessageCount]);

  useEffect(() => {
    if (messages.length > 0 && visibleMessageCount > 0) {
      const latestMessage = messages[visibleMessageCount - 1];
      setLatestMessageType(() => latestMessage.type);
      if (latestMessage.type === "intake") {
        setIntakeOrder(() => latestMessage?.order || 0);
      }
    }

    if (visibleMessageCount === 0) {
      setLatestMessageType(() => "");
    }
  }, [visibleMessageCount]);

  return (
    <section
      ref={target}
      className="relative hidden h-[500vh] tablet:block tablet:py-12"
    >
      <div className="container sticky top-[calc(var(--header-height)+40px)] flex flex-col items-center overflow-hidden">
        <header>
          <h2 className="text-center text-8 font-bold tablet:text-8 tablet:font-extrabold">
            AI 병원코디네이터를 경험해보세요
          </h2>
        </header>
        <div className="mt-10 flex justify-between gap-20">
          <AnimatePresence>
            <div className="relative flex w-[349px] flex-col gap-5">
              <IntakeNote
                active={latestMessageType === "intake"}
                order={intakeOrder}
              />
              <CustomerInquiry active={latestMessageType === "inquiry"} />
              <MedicalInstitutionAndServiceLinkage
                active={latestMessageType === "linkage"}
              />
              <MedicalAppointmentConfirmationAndReservation
                active={
                  latestMessageType === "reservation" ||
                  latestMessageType === null
                }
              />
            </div>
          </AnimatePresence>
          <div className="flex flex-col items-center justify-center rounded-xl bg-[#e7e7e7]/70 px-[107px] py-[40px]">
            <div className="flex h-[632px] w-[349px] flex-col items-start overflow-hidden rounded-xl bg-white shadow-[0_0_20.5px_0_rgba(0,0,0,0.25)]">
              <header className="flex w-full items-center gap-3 border-b-[0.5px] p-4 px-3">
                <CustomerBot className="size-5" />
                <h2 className="text-balance font-semibold text-black">
                  ABC 병원 AI 코디네이터
                </h2>
              </header>
              <div
                ref={chatScrollTarget}
                className="custom-scrollbar flex w-full flex-1 flex-col gap-3 overflow-x-hidden px-4 pt-4"
              >
                {messages
                  .slice(0, visibleMessageCount)
                  .map((message, index) => (
                    <div
                      className={cn(
                        "flex",
                        message.speaker === "bot"
                          ? "justify-start"
                          : "justify-end",
                      )}
                      key={message.id}
                    >
                      <Message message={message} />
                    </div>
                  ))}
              </div>
              <footer className="w-full p-3">
                <div className="flex items-center justify-between gap-2 rounded-3xl border border-border py-2 pl-4 pr-2">
                  <p className="flex-1 text-1 text-[hsl(var(--gray-9))]">
                    메시지를 입력해주세요
                  </p>
                  <button
                    disabled
                    className="justify-center] flex size-5 items-center justify-center rounded-full bg-secondary"
                  >
                    <Icons.arrowUp className="h-4 w-4 stroke-[1.2px] text-secondary-foreground" />
                  </button>
                </div>
              </footer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const tabVariants = {
  hidden: {
    opacity: 0.3,
    scale: 0.98,
    transition: { duration: 0.3, ease: "easeIn" },
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.05, ease: "easeOut" },
  },
};

const contentVariants = {
  hidden: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.15, ease: "easeIn" },
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

interface IntakeNoteProps {
  active?: boolean;
  order?: number;
}
function IntakeNote({ active, order }: IntakeNoteProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial="hidden"
        animate={active ? "visible" : "hidden"}
        variants={tabVariants}
      >
        <header className="flex items-center gap-4">
          <div className="flex size-9 items-center justify-center rounded-4 border bg-muted">
            <Icons.edit className="size-5 stroke-[1.2px] text-muted-foreground" />
          </div>
          <h2 className="text-4 font-bold">접수지 작성</h2>
        </header>
        {active && (
          <motion.div
            className="tab-content pl-[18px] pt-4"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={contentVariants}
          >
            <div className="flex flex-col gap-4 border-l pl-[34px]">
              <p className="text-2 text-muted-foreground">
                자연스러운 대화 흐름 속에서 접수지의 내용을 작성합니다
              </p>
              <div className="relative h-[365px] w-[270px]">
                <Image
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority
                  alt="진료접수지"
                  quality={100}
                  src={`/images/clinic/web-scroll-${order ? order : 0}.png`}
                />
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

interface CustomerInquiryProps {
  active?: boolean;
}
function CustomerInquiry({ active }: CustomerInquiryProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial="hidden"
        animate={active ? "visible" : "hidden"}
        variants={tabVariants}
      >
        <header className="flex items-center gap-4">
          <div className="flex size-9 items-center justify-center rounded-4 border bg-muted">
            <Icons.headphones className="size-5 stroke-[1.2px] text-muted-foreground" />
          </div>
          <h2 className="text-4 font-bold">진료 관련 문의 응대</h2>
        </header>
        {active && (
          <motion.div
            className="tab-content pl-[18px] pt-4"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={contentVariants}
          >
            <div className="flex flex-col gap-4 border-l pl-[34px]">
              <p className="text-2 text-muted-foreground">
                접수지를 작성 중인 상황에서도 매뉴얼을 바탕으로 고객 문의에
                응대할 수 있고, 문의에 대해 검증된 의료 전문 지식을 기반으로
                답변을 제공합니다
              </p>
            </div>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

interface MedicalInstitutionAndServiceLinkageProps {
  active?: boolean;
}
function MedicalInstitutionAndServiceLinkage({
  active,
}: MedicalInstitutionAndServiceLinkageProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial="hidden"
        animate={active ? "visible" : "hidden"}
        variants={tabVariants}
      >
        <header className="flex items-center gap-4">
          <div className="flex size-9 items-center justify-center rounded-4 border bg-muted">
            <Icons.cornerUpRight className="size-5 stroke-[1.2px] text-muted-foreground" />
          </div>
          <h2 className="text-4 font-bold">의료서비스 정보 제공</h2>
        </header>
        {active && (
          <motion.div
            className="tab-content pl-[18px] pt-4"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={contentVariants}
          >
            <div className="flex flex-col gap-4 border-l pl-[34px]">
              <p className="text-2 text-muted-foreground">
                접수지 내용을 바탕으로 의료진 및 의료기관 정보를 제공하거나
                검증된 의학 컨텐츠를 추천합니다
              </p>
            </div>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

interface MedicalAppointmentConfirmationAndReservationProps {
  active?: boolean;
}
function MedicalAppointmentConfirmationAndReservation({
  active,
}: MedicalAppointmentConfirmationAndReservationProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial="hidden"
        animate={active ? "visible" : "hidden"}
        variants={tabVariants}
      >
        <header className="flex items-center gap-4">
          <div className="flex size-9 items-center justify-center rounded-4 border bg-muted">
            <Icons.calendarCheck className="size-5 stroke-[1.2px] text-muted-foreground" />
          </div>
          <h2 className="text-4 font-bold">진료 일정 확인 및 예약</h2>
        </header>
        {active && (
          <motion.div
            className="tab-content pl-[18px] pt-4"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={contentVariants}
          >
            <div className="flex flex-col gap-4 border-l pl-[34px]">
              <p className="text-2 text-muted-foreground">
                의료진의 예약 가능한 시간을 바탕으로 고객과 일정을 조율하고
                확인된 일시로 예약을 진행합니다
              </p>
            </div>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

interface CustomerBotProps extends LucideProps {}
function CustomerBot(props: CustomerBotProps) {
  return (
    <svg
      {...props}
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g opacity="0.8">
        <path
          d="M0 16C0 7.16344 7.16344 0 16 0C24.8366 0 32 7.16344 32 16C32 24.8366 24.8366 32 16 32C7.16344 32 0 24.8366 0 16Z"
          fill="#20B9A9"
        />
        <path
          d="M16 12.6666V9.33325H12.6667"
          stroke="#1A211E"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21 12.6667H11C10.0795 12.6667 9.33333 13.4129 9.33333 14.3334V21.0001C9.33333 21.9206 10.0795 22.6667 11 22.6667H21C21.9205 22.6667 22.6667 21.9206 22.6667 21.0001V14.3334C22.6667 13.4129 21.9205 12.6667 21 12.6667Z"
          stroke="#1A211E"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.66667 17.6667H9.33334"
          stroke="#1A211E"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22.6667 17.6667H24.3333"
          stroke="#1A211E"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18.5 16.8333V18.4999"
          stroke="#1A211E"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.5 16.8333V18.4999"
          stroke="#1A211E"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

type MessageType = {
  id: number;
  type: ActionType;
  order?: number;
  speaker: "bot" | "user";
  content: string;
  references?: Reference[];
  recommendations?: Recommendation[];
  reservation?: Reservation;
};

type ActionType = "intake" | "inquiry" | "linkage" | "reservation" | null;
type Reference = {
  title: string;
};

type Recommendation = {
  title: string;
  description: string;
};

type Reservation = {
  name: string;
  place: string;
  datetime: string;
};

const messages: MessageType[] = [
  {
    id: 1,
    type: "intake",
    speaker: "bot",
    order: 0,
    content:
      "안녕하세요, ABC 병원 AI 코디네이터입니다. 이름과 성별, 생년월일, 주소지를 알려주시겠어요?",
  },
  {
    id: 2,
    type: "intake",
    order: 1,
    speaker: "user",
    content: "홍길동. 남자구요, 43년 1월 1일생입니다. 역삼로 165에 살아요.",
  },
  {
    id: 3,
    type: "intake",
    order: 1,
    speaker: "bot",
    content: "홍길동님. 무슨 고민으로 찾아오셨나요?",
  },
  {
    id: 4,
    type: "intake",
    order: 2,
    speaker: "user",
    content:
      "불안증때문에 너무 고민입니다. 하루에도 몇번씩 일어나지않는 일에 불안하고 긴장되고 온몸이 떨리기도하고 집중력도 저하됩니다 ㅠㅠ 원래 부모님과 사이가 안 좋긴 했지만 최근에 부모님과의 갈등이 심하게 있었어요.",
  },
  {
    id: 5,
    type: "intake",
    order: 2,
    speaker: "bot",
    content:
      "홍길동님, 불안증으로 많이 힘드시겠어요. 부모님과의 갈등이 그 불안감을 더욱 심화시키는 것 같네요. 불안 증상이 나타나기 시작한 시기를 알게 되면, 홍길동님의 상황을 더 잘 이해할 수 있고, 그에 맞는 치료 계획을 의사 선생님과 함께 정하는데 도움이 될 거에요. 혹시 이러한 불안 증상이 언제부터 시작되었는지 알려주실 수 있나요?",
  },
  {
    id: 6,
    type: "inquiry",
    speaker: "user",
    content:
      "1개월 가량 되었어요. 그런데 정신과를 방문하면 혹시 기록에 남거나 불이익을 받지 않나요..?",
  },
  {
    id: 7,
    type: "inquiry",
    speaker: "bot",
    content:
      "정신건강의학과 진료를 보게 되면 해당 병원 진료 기록이 작성되고, 건강보험 진료를 한 경우 진단명, 처방 내용 등의 기록이 국민건강보험공단에 남지만, 진료 기록이나 국민건강보험공단의 기록은 의료법상 본인 동의 없이 공개될 수 없습니다. 이는 가까운 가족이 열람을 원하여도 마찬가지입니다. 많이 걱정하는 것이 취업, 임용 등에서 불이익이 있지 않을까 하는 점인데, 국가 기관이나 대기업도 개인의 진료 기록을 열람할 수 없어 병원 진료 여부를 알 수 없고 취업 시 불이익도 물론 없어요. ",
    references: [{ title: "정신건강의학과 치료가 기록에 남나요?" }],
  },
  {
    id: 8,
    type: "inquiry",
    speaker: "user",
    content: "아 네 설명 감사해요.",
  },
  {
    id: 9,
    type: "intake",
    order: 2,
    speaker: "bot",
    content:
      "네, 저도 감사해요. 그렇다면 혹시 이전에 정신과를 방문하셨던 경험이나 약물 치료 경험이 있으신지 여쭤봐도 될까요? ",
  },
  {
    id: 10,
    type: "intake",
    order: 3,
    speaker: "user",
    content:
      "항불안제를 2년째 복용중이에요. 근데 혹시 오래 먹으면 치매에 걸릴 확률이 높아지나요?",
  },
  {
    id: 11,
    type: "inquiry",
    speaker: "bot",
    content:
      "항불안제 및 수면제와 치매와의 관계에 대해 세계적으로 많은 연구들이 진행되고 있으나 그 결과가 일관되지 않고, 따라서 현 시점에서 치매와 분명한 상관관계가 있다고 보기 어렵습니다. 향후 연구결과를 예측할 수는 없으나, 오히려 약물치료를 하지 않아 발생하는 지속적인 수면 부족이나 불안감이 정신건강을 해치는 중요한 요소가 될 수 있습니다. 수면제나 항불안제를 복용하다가 치매가 걱정되어 갑작스럽게 약물을 중단하게 되면 약물 복용 이전보다 더욱 잠을 자지 못하는 등 증상이 갑자기 더 나빠지게 되는 경우도 있습니다. 따라서 이러한 경우에는 임의로 약을 중단하거나 줄이는 것보다, 정신건강의학과 의사와 상담을 통하여 걱정이 되는 약물을 바꾸어보거나 점차적으로 줄여나가는 것이 바람직합니다.",
    references: [{ title: "ABC 병원 정신건강의학과 B 전공의 검토 내용" }],
  },
  {
    id: 12,
    type: "inquiry",
    speaker: "user",
    content: "네 알겠습니다",
  },
  {
    id: 13,
    type: "linkage",
    speaker: "bot",
    content:
      "정신건강의학과 치료는 조기에 건강한 일상으로 회복하는 가장 좋은 방법이에요. 불안증에 대한 고민을 가장 효과적으로 해결할 수 있는 전문의 선생님들을 소개해드릴게요.",
    recommendations: [
      {
        title: "A 전문의",
        description: "불안장애, 수면장애",
      },
      {
        title: "B 전문의",
        description: "스트레스. 불안증",
      },
    ],
  },
  {
    id: 14,
    type: "linkage",
    speaker: "user",
    content: "B 선생님으로 할게요",
  },
  {
    id: 15,
    type: "reservation",
    speaker: "bot",
    content:
      "그럼 예약을 도와드려도 괜찮을까요? 가장 빠른 시간은 2024년 2월 4일 토요일 오전 10시입니다. 만약 어려우시다면 내원 가능하신 시간을 알려주세요.",
  },
  {
    id: 16,
    type: "reservation",
    speaker: "user",
    content: "네 그 시간으로 예약해주세요.",
  },
  {
    id: 17,
    type: "reservation",
    speaker: "bot",
    content:
      "네, 예약이 완료되었습니다. 홍길동님의 예약 내용은 다음과 같습니다.",
    reservation: {
      name: "홍길동",
      place: "B 정신과의원",
      datetime: "2024년 2월 4일 (토) 10시",
    },
  },
  {
    id: 18,
    type: null,
    speaker: "bot",
    content: "알겠습니다. 그럼 2월 4일 토요일 오전 10시에 뵙겠습니다.",
  },
];

function Message({ message }: { message: MessageType }) {
  if (message.type === null) {
    return (
      <motion.div
        className="flex w-full justify-center gap-2 py-3"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <button className="text-card-foreground flex h-9 items-center rounded-full border bg-muted px-4 text-2">
          👍 좋아요! 감사합니다
        </button>
        <button className="text-card-foreground flex h-9 items-center rounded-full border bg-transparent px-4 text-2">
          🤔 흠, 아쉽네요
        </button>
      </motion.div>
    );
  }

  if (message.speaker === "user") {
    return (
      <motion.div
        className="flex w-fit max-w-[240px] flex-col items-center justify-center rounded-4 rounded-br-none border border-border bg-transparent px-4 py-3"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <p className="break-keep text-2 font-medium text-foreground">
          {message.content}
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="flex flex-col"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <div className="flex items-end justify-start gap-2">
        <CustomerBot className="size-7" />
        <div className="flex w-fit max-w-[248px] flex-col items-center justify-center rounded-4 rounded-bl-none bg-[hsl(var(--gray-3))]">
          <p className="text-card-foreground break-keep p-4 text-2 font-medium">
            {message.content}
          </p>
          {message.references && (
            <div className="flex w-full flex-col gap-0.5 border-t-[0.5px] border-t-border p-4">
              <h2 className="text-1 font-bold text-muted-foreground">
                참고자료
              </h2>
              {message.references.map((reference) => (
                <div
                  className="flex w-full items-center gap-1"
                  key={reference.title}
                >
                  <span className="max-w-[198px] truncate text-1 text-muted-foreground underline underline-offset-2">
                    {reference.title}
                  </span>
                  <div className="min-w-4 shrink-0">
                    <Icons.externalLink className="foreground size-[14px] shrink-0 text-muted" />
                  </div>
                </div>
              ))}
            </div>
          )}
          {message.reservation && (
            <div className="flex w-full flex-col gap-1 border-t-[0.5px] border-t-border p-4">
              <h2 className="text-1 font-semibold text-muted-foreground">
                예약 내역
              </h2>
              <ul className="ml-2 list-none text-1 text-muted-foreground">
                <li className="relative pl-2 before:absolute before:left-0 before:top-[7.5px] before:h-[2px] before:w-[2px] before:rounded-full before:bg-foreground">
                  성명: {message.reservation.name}
                </li>
                <li className="relative pl-2 before:absolute before:left-0 before:top-[7.5px] before:h-[2px] before:w-[2px] before:rounded-full before:bg-foreground">
                  예약 병원: {message.reservation.place}
                </li>
                <li className="relative pl-2 before:absolute before:left-0 before:top-[7.5px] before:h-[2px] before:w-[2px] before:rounded-full before:bg-foreground">
                  예약 일시: {message.reservation.datetime}
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
      {message.recommendations && (
        <div className="ml-[38px] mt-[12px] flex gap-3">
          {message.recommendations.map((recommendation) => (
            <div
              key={recommendation.title}
              className="flex w-[145px] flex-col rounded-3 border"
            >
              <div className="img-box h-[120px] bg-muted"></div>
              <div className="text-box flex min-w-0 items-center justify-between gap-[10px] p-3 text-foreground">
                <div className="flex max-w-[95px] flex-col gap-1">
                  <p className="text-2 font-bold text-muted-foreground">
                    {recommendation.title}
                  </p>
                  <p className="truncate text-1 text-muted-foreground">
                    {recommendation.description}
                  </p>
                </div>
                <Icons.externalLink className="h-4 w-4 shrink-0 text-muted-foreground" />
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
