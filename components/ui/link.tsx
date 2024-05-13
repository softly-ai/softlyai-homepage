import * as React from "react";
import NextLink from "next/link";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const linkVariants = cva(
  "gap-1 font-regular disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        text: "hover:text-primary-600 active:text-primary-700 text-primary",
        underline:
          "hover:bg-secondary-950 bg-secondary text-secondary-foreground focus-visible:ring-secondary active:bg-black",
      },
      size: {
        "0": "text-[10px] leading-[14px]",
        "1": "text-1",
        "2": "text-2",
      },
    },
    defaultVariants: {
      variant: "text",
      size: "2",
    },
  },
);

export interface LinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof linkVariants> {
  href: string;
  asChild?: boolean;
}

const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ className, href, variant, asChild = false, ...props }, ref) => {
    if (asChild)
      return (
        <Slot
          className={cn(linkVariants({ variant, className }), "")}
          ref={ref}
          {...props}
        />
      );

    return (
      <NextLink
        className={cn(linkVariants({ variant, className }))}
        ref={ref}
        href={href}
        {...props}
      />
    );
  },
);
Link.displayName = "Link";

export { Link, linkVariants };
