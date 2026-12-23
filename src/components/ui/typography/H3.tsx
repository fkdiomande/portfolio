import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const H3 = ({ className, ...props }: ComponentProps<"h3">) => (
  <h3 className={clsx("scroll-m-20 text-lg 2xl:text-2xl font-semibold tracking-tight", className)} {...props} />
);
