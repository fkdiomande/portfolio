import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { buttonVariants } from "./button-variants";

type ButtonPropsType = VariantProps<typeof buttonVariants> &
  (({ href: string } & ComponentProps<"a">) | ({ href?: undefined } & ComponentProps<"button">));

/** A link when it has an `href`, a button otherwise. */
export const Button = ({ className, variant = "default", size = "sm", ...props }: ButtonPropsType) => {
  const classes = buttonVariants({ variant, size, className });
  if (props.href !== undefined) return <a data-slot="button" className={classes} {...props} />;
  return <button data-slot="button" type="button" className={classes} {...(props as ComponentProps<"button">)} />;
};
