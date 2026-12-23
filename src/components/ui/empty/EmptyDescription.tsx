import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const EmptyDescription = ({ className, ...props }: ComponentProps<"div">) => (
  <div
    data-slot="empty-description"
    className={cn(
      "text-sm/relaxed text-muted-foreground [&>a:hover]:text-primary [&>a]:underline [&>a]:underline-offset-4",
      className,
    )}
    {...props}
  />
);
