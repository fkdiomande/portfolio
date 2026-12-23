import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const P = ({ className, ...props }: ComponentProps<"p">) => (
  <p className={clsx("leading-7 not-first:mt-6", className)} {...props} />
);
