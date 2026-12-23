import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const CardContent = ({ className, ...props }: ComponentProps<"div">) => (
  <div data-slot="card-content" className={clsx("p-0", className)} {...props} />
);
