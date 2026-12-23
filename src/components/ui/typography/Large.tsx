import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const Large = ({ className, ...props }: ComponentProps<"div">) => (
  <div className={clsx("text-sm 2xl:text-lg font-semibold", className)} {...props} />
);
