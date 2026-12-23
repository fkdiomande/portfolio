import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const Muted = ({ className, ...props }: ComponentProps<"p">) => (
  <p className={clsx("text-muted-foreground text-xs 2xl:text-sm", className)} {...props} />
);
