import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const TableHead = ({ className, ...props }: ComponentProps<"th">) => (
  <th
    className={clsx(
      "border px-4 py-2 text-left font-bold [[align=center]]:text-center [[align=right]]:text-right",
      className,
    )}
    {...props}
  />
);
