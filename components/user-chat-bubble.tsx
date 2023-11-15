import { HTMLAttributes } from "react";

interface UserChatBubbleProps extends HTMLAttributes<HTMLDivElement> {
  isTyping?: boolean;
}

export function UserChatBubble({ isTyping, children }: UserChatBubbleProps) {
  return (
    <div>
      <p className="text-sm font-medium text-zinc-200">User</p>
      <div className="mt-2 rounded-lg rounded-bl-none bg-[#414141] px-4 py-3 text-sm text-zinc-200">
        {isTyping ? <LoadingBubble /> : children}
      </div>
    </div>
  );
}

function LoadingBubble() {
  return (
    <div className="flex items-center py-1">
      <div className="bubble mx-0.5 h-1.5 w-1.5 rounded-full bg-gray-500"></div>
      <div className="bubble mx-0.5 h-1.5 w-1.5 rounded-full bg-gray-500"></div>
      <div className="bubble mx-0.5 h-1.5 w-1.5 rounded-full bg-gray-500"></div>
    </div>
  );
}
