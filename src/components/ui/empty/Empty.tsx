import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const Empty = ({ className, ...props }: ComponentProps<"div">) => (
  <div
    data-slot="empty"
    className={cn(
      "gap-4 rounded border-dashed p-12 flex w-full min-w-0 flex-1 flex-col items-center justify-center text-center text-balance",
      className,
    )}
    {...props}
  />
);
