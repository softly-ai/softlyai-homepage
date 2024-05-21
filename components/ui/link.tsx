import * as React from "react";
import NextLink from "next/link";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const linkVariants = cva(
  "inline-flex items-center justify-start gap-1 font-normal",
  {
    variants: {
      variant: {
        text: "!text-primary hover:!text-primary-600 active:!text-primary-700",
        underline: "!text-foreground hover:underline hover:underline-offset-4",
      },
      size: {
        xs: "text-[10px] leading-[14px] font-normal",
        sm: "text-1 font-normal",
        md: "text-2 font-medium",
        lg: "text-3 font-medium",
      },
    },
    defaultVariants: {
      variant: "text",
      size: "md",
    },
  },
);

export interface TextLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof linkVariants> {
  href: string;
  disabled?: boolean;
  asChild?: boolean;
}

const TextLink = React.forwardRef<HTMLAnchorElement, TextLinkProps>(
  (
    {
      className,
      href,
      children,
      variant,
      size,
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
            linkVariants({ variant, size }),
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
          linkVariants({ variant, size }),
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
TextLink.displayName = "Link";

export { TextLink, linkVariants };
