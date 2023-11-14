import { FadeIn } from "@/components/animated/fade-in";
import { FAQ } from "@/components/faq";

interface AIChatFAQProps {}

export function AIChatFAQ(props: AIChatFAQProps) {
  return (
    <FadeIn>
      <div className="container py-[100px] desktop:py-[140px]">
        <h2 className="mb-12 text-center text-3xl font-semibold text-zinc-300 desktop:mb-20 desktop:text-[40px]">
          FAQ
        </h2>
        <FAQ />
      </div>
    </FadeIn>
  );
}
