import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const EmptyHeader = ({ className, ...props }: ComponentProps<"div">) => (
  <div data-slot="empty-header" className={cn("gap-2 flex max-w-sm flex-col items-center", className)} {...props} />
);
