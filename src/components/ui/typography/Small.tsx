import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const Small = ({ className, ...props }: ComponentProps<"small">) => (
  <small className={clsx("text-xs 2xl:text-sm leading-none font-medium", className)} {...props} />
);
