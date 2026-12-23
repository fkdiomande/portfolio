import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const CardFooter = ({ className, ...props }: ComponentProps<"div">) => (
  <div data-slot="card-footer" className={clsx("px-4 [.border-t]:pt-4 flex items-center", className)} {...props} />
);
