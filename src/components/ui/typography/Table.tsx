import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const Table = ({ className, ...props }: ComponentProps<"table">) => (
  <div className="my-6 w-full overflow-y-auto">
    <table className={clsx("w-full", className)} {...props} />
  </div>
);
