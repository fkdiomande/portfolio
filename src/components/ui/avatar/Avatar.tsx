import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

type AvatarPropsType = ComponentProps<"div"> & {
  size?: "md" | "sm" | "lg" | "xl";
};

export const Avatar = ({ size = "md", className, ...props }: AvatarPropsType) => (
  <div
    data-slot="avatar"
    data-size={size}
    className={cn(
      "size-6 2xl:size-8 rounded-full after:rounded-full data-[size=lg]:size-8 2xl:data-[size=lg]:size-10 data-[size=xl]:size-20 2xl:data-[size=xl]:size-28 data-[size=sm]:size-5 2xl:data-[size=sm]:size-6 after:border-border group/avatar relative flex shrink-0 select-none after:absolute after:inset-0 after:border after:mix-blend-darken",
      className,
    )}
    {...props}
  />
);
