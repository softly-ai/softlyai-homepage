import { cn } from "@/lib/utils";

import { CRMMeetingArrangement } from "@/components/products/ai-chat//crm-metting-arrangement";
import { ProductDemo } from "@/components/products/ai-chat//product-demo";
import { BlogAndFAQReference } from "@/components/products/ai-chat/blog-and-faq-reference";

interface UseCaseItemProps {
  index: number;
  title: string;
}

const CHAT_STORY = {
  1: BlogAndFAQReference,
  2: CRMMeetingArrangement,
  3: ProductDemo,
};

export function UseCaseItem({ index, title }: UseCaseItemProps) {
  const Story = CHAT_STORY[index as keyof typeof CHAT_STORY];

  return (
    <div className="flex flex-col gap-4 pb-[100px] desktop:pb-[140px]">
      <header>
        <h3
          data-index={`0${index}`}
          className={cn(
            "translate-x-3 py-[14px] text-lg font-semibold text-zinc-300 desktop:text-[20px]",
            "before:absolute before:translate-x-[-12px] before:translate-y-[-16px] before:text-xl before:font-bold before:tracking-tighter before:text-zinc-600 before:content-[attr(data-index)]",
          )}
        >
          {title}
        </h3>
      </header>
      <div className="space-y-4 rounded-lg border border-zinc-800 bg-black p-4">
        <Story />
      </div>
    </div>
  );
}
