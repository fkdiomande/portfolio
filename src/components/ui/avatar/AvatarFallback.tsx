import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const AvatarFallback = ({ className, ...props }: ComponentProps<"span">) => (
  <span
    data-slot="avatar-fallback"
    className={cn(
      "bg-muted text-muted-foreground rounded-full flex size-full items-center justify-center text-xs 2xl:text-sm group-data-[size=sm]/avatar:text-3xs 2xl:group-data-[size=sm]/avatar:text-xs group-data-[size=xl]/avatar:text-xl 2xl:group-data-[size=xl]/avatar:text-2xl",
      className,
    )}
    {...props}
  />
);
