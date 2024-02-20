import { cn } from "@/lib/utils";

interface SpacerProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Spacer({ className }: SpacerProps) {
  return <div className={cn("h-16", className)} />;
}
