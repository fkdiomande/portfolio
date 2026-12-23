import { clsx } from "clsx";
import type { ComponentProps } from "react";

type CardPropsType = ComponentProps<"div"> & {
  size?: "default" | "sm";
  hoverable?: boolean;
};

export const Card = ({ className, size = "default", hoverable = false, ...props }: CardPropsType) => (
  <div
    data-slot="card"
    data-size={size}
    className={clsx(
      "bg-card text-card-foreground gap-3 2xl:gap-4 overflow-hidden rounded p-3 2xl:p-4 text-xs 2xl:text-sm has-[>img:first-child]:pt-0 data-[size=sm]:gap-3 data-[size=sm]:py-3 2xl:data-[size=sm]:gap-4 2xl:data-[size=sm]:py-4 group/card flex flex-col ring-[0.2px] ring-card-ring",
      hoverable && "ring-[0.4px] hover:ring-ring-alt cursor-pointer",
      className,
    )}
    {...props}
  />
);
