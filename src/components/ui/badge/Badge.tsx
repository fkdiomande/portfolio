import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const badgeVariants = cva(
  "gap-1 rounded border border-transparent px-2 py-0.5 text-2xs 2xl:text-xs font transition-all has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 2xl:has-data-[icon=inline-end]:pr-1.5 2xl:has-data-[icon=inline-start]:pl-1.5 [&>svg]:size-2.5! 2xl:[&>svg]:size-3! inline-flex items-center justify-center w-fit whitespace-nowrap shrink-0 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 aria-invalid:border-destructive overflow-hidden group/badge",
  {
    variants: {
      variant: {
        default: "bg-primary/5 border-border-alt text-primary [a]:hover:bg-primary/20",
        secondary: "bg-secondary/5 border-secondary text-secondary-800 [a]:hover:bg-secondary/20",
        destructive: "bg-destructive/10 border-destructive text-destructive [a]:hover:bg-destructive/20",
        outline: "bg-foreground/10 border-foreground text-foreground [a]:hover:bg-foreground/20",
        ghost: "bg-muted/10 border-muted text-muted-foreground [a]:hover:bg-muted/20",
        link: "bg-primary/10 border-primary text-primary underline-offset-4 hover:underline [a]:hover:bg-primary/20",
        success: "bg-success-100 border-success-500 text-success-700 [a]:hover:bg-success-200",
        danger: "bg-danger-100 border-danger-500 text-danger-700 [a]:hover:bg-danger-200",
        warning: "bg-warning-100 border-warning-500 text-warning-700 [a]:hover:bg-warning-200",
        info: "bg-info-100 border-info-500 text-info-700 [a]:hover:bg-info-200",
        neutral: "bg-neutral-100 border-neutral-400 text-neutral-700 [a]:hover:bg-neutral-200",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type BadgePropsType = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export const Badge = ({ variant = "default", className, ...props }: BadgePropsType) => (
  <span data-slot="badge" className={cn(badgeVariants({ variant, className }))} {...props} />
);
