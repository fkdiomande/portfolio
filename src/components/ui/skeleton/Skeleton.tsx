import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const Skeleton = ({ className, ...props }: ComponentProps<"div">) => (
  <div data-slot="skeleton" className={cn("bg-muted rounded animate-pulse", className)} {...props} />
);
