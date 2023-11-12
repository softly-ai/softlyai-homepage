import React from "react";

import { cn } from "@/lib/utils";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export type HoverPopoverProps = {
  popOverTrigger: React.ReactNode;
  popOverContent: React.ReactNode;
  popOverContentClassName?: string;
};

export default function HoverPopover({
  popOverTrigger,
  popOverContent,
  popOverContentClassName,
}: HoverPopoverProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const closeTimeoutRef = React.useRef<NodeJS.Timeout>();

  const handleMouseEnter = () => {
    clearTimeout(closeTimeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 100);
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {popOverTrigger}
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className={cn(popOverContentClassName)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {popOverContent}
      </PopoverContent>
    </Popover>
  );
}
