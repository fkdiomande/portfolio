import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const H5 = ({ className, ...props }: ComponentProps<"h5">) => (
  <h5 className={clsx("scroll-m-20 text-sm 2xl:text-lg font-semibold tracking-tight", className)} {...props} />
);
