import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const AvatarGroup = ({ className, ...props }: ComponentProps<"div">) => (
  <div
    data-slot="avatar-group"
    className={cn(
      "*:data-[slot=avatar]:ring-background group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2",
      className,
    )}
    {...props}
  />
);
