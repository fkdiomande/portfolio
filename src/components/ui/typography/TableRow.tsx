import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const TableRow = ({ className, ...props }: ComponentProps<"tr">) => (
  <tr className={clsx("m-0 border-t p-0 even:bg-muted", className)} {...props} />
);
