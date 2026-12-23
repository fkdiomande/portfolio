import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const InlineCode = ({ className, ...props }: ComponentProps<"code">) => (
  <code
    className={clsx(
      "bg-muted relative rounded px-[0.3rem] py-[0.2rem] font-mono text-xs 2xl:text-sm font-semibold",
      className,
    )}
    {...props}
  />
);
