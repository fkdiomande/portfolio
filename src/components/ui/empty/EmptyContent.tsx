import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const EmptyContent = ({ className, ...props }: ComponentProps<"div">) => (
  <div
    data-slot="empty-content"
    className={cn("gap-4 text-sm flex w-full max-w-sm min-w-0 flex-col items-center text-balance", className)}
    {...props}
  />
);
