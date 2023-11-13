import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function Page() {
  return (
    <>
      <section className="bg-black">
        <div className="container flex flex-col gap-20 py-[140px]">
          <div className="space-y-7">
            <Badge className="bg-[#1f1f21]/70 px-5 py-2.5 text-sm font-normal text-zinc-300 hover:bg-[#1f1f21]/70">
              AI.Chat API
            </Badge>
            <h2 className="break-keep text-4xl font-semibold leading-snug">
              Build in-app <br className="block desktop:hidden" />
              <span className="text-yellow-400">AI CRM Assistant</span>
            </h2>
            <p className="break-keep text-sm leading-6 text-zinc-100">
              잠재 고객 문의를 실시간으로 정확하게 대응하여 구매 고객으로
              전환하는 일, 이제 AI가 도와드려요
            </p>
            <Button className="font-semibold">도입 문의하기</Button>
          </div>
          <div>
            <div className="image h-full w-full bg-red-300 pt-[300px]"></div>
          </div>
        </div>
      </section>
    </>
  );
}
