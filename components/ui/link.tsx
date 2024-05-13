import * as React from "react";
import NextLink from "next/link";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const linkVariants = cva(
  "inline-flex items-center justify-center gap-1 font-normal",
  {
    variants: {
      variant: {
        text: "!text-primary hover:!text-primary-600 active:!text-primary-700",
        underline: "!text-foreground hover:underline",
      },
      size: {
        xs: "text-[10px] leading-[14px]",
        sm: "text-1",
        md: "text-2",
      },
    },
    defaultVariants: {
      variant: "text",
      size: "md",
    },
  },
  defaultVariants: {
    variant: "text",
    size: "2",
  },
});

export interface LinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof linkVariants> {
  href: string;
  disabled?: boolean;
  asChild?: boolean;
}

const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  (
    {
      className,
      href,
      children,
      variant,
      disabled = false,
      asChild = false,
      ...props
    },
    ref,
  ) => {
    if (asChild)
      return (
        <Slot
          className={cn(
            linkVariants({ variant }),
            className,
            disabled && "pointer-events-none opacity-50",
          )}
          ref={ref}
          {...props}
        >
          {children}
        </Slot>
      );

    return (
      <NextLink
        className={cn(
          linkVariants({ variant }),
          className,
          disabled && "pointer-events-none opacity-50",
        )}
        ref={ref}
        href={href}
        {...props}
      >
        {children}
      </NextLink>
    );
  },
);
Link.displayName = "Link";

export { Link, linkVariants };
