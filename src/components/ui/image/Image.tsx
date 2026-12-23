import type { ComponentProps } from "react";

type ImagePropsType = Omit<ComponentProps<"img">, "src" | "alt"> & { src: string; alt: string };

/** A picture imported from src/assets (its URL), loaded lazily. */
export const Image = ({ loading = "lazy", decoding = "async", alt, ...props }: ImagePropsType) => (
  <img loading={loading} decoding={decoding} alt={alt} {...props} />
);
