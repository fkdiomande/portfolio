import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const Label = ({ className, ...props }: ComponentProps<"label">) => (
  <label
    data-slot="label"
    className={cn(
      "gap-1.5 2xl:gap-2 text-xs 2xl:text-sm leading-none font-medium group-data-[disabled=true]:opacity-50 peer-disabled:opacity-50 flex items-center select-none group-data-[disabled=true]:pointer-events-none peer-disabled:cursor-not-allowed",
      className,
    )}
    {...props}
  />
);
