import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const CardAction = ({ className, ...props }: ComponentProps<"div">) => (
  <div
    data-slot="card-action"
    className={clsx("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
    {...props}
  />
);
