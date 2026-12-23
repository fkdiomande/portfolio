import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const H4 = ({ className, ...props }: ComponentProps<"h4">) => (
  <h4 className={clsx("scroll-m-20 text-base 2xl:text-xl font-semibold tracking-tight", className)} {...props} />
);
