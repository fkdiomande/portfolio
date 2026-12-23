import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const KbdGroup = ({ className, ...props }: ComponentProps<"kbd">) => (
  <kbd data-slot="kbd-group" className={cn("gap-1 inline-flex items-center", className)} {...props} />
);
