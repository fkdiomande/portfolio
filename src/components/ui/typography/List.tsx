import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const List = ({ className, ...props }: ComponentProps<"ul">) => (
  <ul className={clsx("my-6 ml-6 list-disc [&>li]:mt-2", className)} {...props} />
);
