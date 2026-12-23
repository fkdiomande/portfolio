import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const CardDescription = ({ className, ...props }: ComponentProps<"div">) => (
  <div
    data-slot="card-description"
    className={clsx("text-muted-foreground text-xs 2xl:text-sm", className)}
    {...props}
  />
);
