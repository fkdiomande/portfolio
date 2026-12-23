import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

type AvatarImagePropsType = ComponentProps<"img"> & { src: string };

export const AvatarImage = ({ className, alt = "", ...props }: AvatarImagePropsType) => (
  <img
    data-slot="avatar-image"
    alt={alt}
    className={cn("rounded-full aspect-square size-full object-cover", className)}
    {...props}
  />
);
