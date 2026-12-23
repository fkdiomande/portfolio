import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const Lead = ({ className, ...props }: ComponentProps<"p">) => (
  <p className={clsx("text-muted-foreground text-base 2xl:text-xl", className)} {...props} />
);
