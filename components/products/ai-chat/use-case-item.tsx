import { cn } from "@/lib/utils";

import { SystemChatBubble } from "@/components/system-chat-bubble";
import { UserChatBubble } from "@/components/user-chat-bubble";

interface UseCaseItemProps {
  index: number;
  title: string;
}

export function UseCaseItem({ index, title }: UseCaseItemProps) {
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
        <UserChatBubble isTyping />
        <SystemChatBubble>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
        </SystemChatBubble>
      </div>
    </div>
  );
}
