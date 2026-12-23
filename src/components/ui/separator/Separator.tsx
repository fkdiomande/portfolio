import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

type SeparatorPropsType = ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical";
};

export const Separator = ({ orientation = "horizontal", className, ...props }: SeparatorPropsType) => (
  <div
    role="separator"
    data-slot="separator"
    data-orientation={orientation}
    className={cn(
      "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
      className,
    )}
    {...props}
  />
);
