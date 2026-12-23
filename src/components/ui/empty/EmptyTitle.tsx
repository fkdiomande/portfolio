import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const EmptyTitle = ({ className, ...props }: ComponentProps<"div">) => (
  <div data-slot="empty-title" className={cn("text-lg font-medium tracking-tight", className)} {...props} />
);
