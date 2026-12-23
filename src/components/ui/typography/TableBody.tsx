import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const TableBody = ({ className, ...props }: ComponentProps<"tbody">) => (
  <tbody className={clsx(className)} {...props} />
);
