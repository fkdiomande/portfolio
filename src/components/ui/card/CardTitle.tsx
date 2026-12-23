import { clsx } from "clsx";
import type { ComponentProps } from "react";

export const CardTitle = ({ className, ...props }: ComponentProps<"div">) => (
  <div
    data-slot="card-title"
    className={clsx(
      "p-0 text-sm 2xl:text-base leading-normal font-medium group-data-[size=sm]/card:text-xs 2xl:group-data-[size=sm]/card:text-sm",
      className,
    )}
    {...props}
  />
);
