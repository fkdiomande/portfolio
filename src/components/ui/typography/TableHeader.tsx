import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const TableHeader = ({ className, ...props }: ComponentProps<"thead">) => (
  <thead className={clsx(className)} {...props} />
);
