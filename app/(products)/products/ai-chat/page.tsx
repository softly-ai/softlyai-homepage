import { AIChatFAQ } from "@/components/products/ai-chat/faq";
import { AIChatHero } from "@/components/products/ai-chat/hero";
import { UseCases } from "@/components/products/ai-chat/use-cases";

export default function Page() {
  return (
    <>
      <AIChatHero />
      <UseCases />
      <AIChatFAQ />
    </>
  );
}
