import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const H1 = ({ className, ...props }: ComponentProps<"h1">) => (
  <h1
    className={clsx("scroll-m-20 text-2xl 2xl:text-4xl font-extrabold tracking-tight text-balance", className)}
    {...props}
  />
);
