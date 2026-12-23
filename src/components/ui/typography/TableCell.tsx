import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const TableCell = ({ className, ...props }: ComponentProps<"td">) => (
  <td
    className={clsx("border px-4 py-2 text-left [[align=center]]:text-center [[align=right]]:text-right", className)}
    {...props}
  />
);
