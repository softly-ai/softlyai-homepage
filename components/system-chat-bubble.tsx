interface SystemChatBubbleProps {
  children: React.ReactNode;
}

export function SystemChatBubble(props: SystemChatBubbleProps) {
  return (
    <div className="flex w-full justify-end">
      <div className="flex w-full max-w-[450px] flex-col items-end">
        <p className="text-sm font-medium text-zinc-200">System</p>
        <div className="mt-2 w-full rounded-lg rounded-br-none bg-[#facc15] px-4 py-3 text-sm text-[#422006]">
          {props.children}
        </div>
      </div>
    </div>
  );
}
