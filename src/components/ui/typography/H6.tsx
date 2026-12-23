import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const H6 = ({ className, ...props }: ComponentProps<"h6">) => (
  <h6 className={clsx("scroll-m-20 text-xs 2xl:text-base font-semibold tracking-tight", className)} {...props} />
);
