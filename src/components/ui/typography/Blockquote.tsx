import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const Blockquote = ({ className, ...props }: ComponentProps<"blockquote">) => (
  <blockquote className={clsx("mt-6 border-l-2 pl-6 italic", className)} {...props} />
);
