import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const H2 = ({ className, ...props }: ComponentProps<"h2">) => (
  <h2
    className={clsx(
      "scroll-m-20 border-b pb-1.5 2xl:pb-2 text-xl 2xl:text-3xl font-semibold tracking-tight first:mt-0",
      className,
    )}
    {...props}
  />
);
