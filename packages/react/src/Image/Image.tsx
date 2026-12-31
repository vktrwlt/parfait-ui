import { image, type ImageVariants } from "@parfait-ui/styles";
import type { ImgHTMLAttributes, Ref } from "react";
import { join, type TestId } from "../shared.js";

export interface ImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "alt" | "src" | "children" | "border" | "align">, TestId {
  ref?: Ref<HTMLImageElement>;
  /** The picture's address. */
  src: string;
  /** What it shows, for people who can't see it. Use "" when it only decorates. */
  alt: string;
  /** Fills the width in this shape, so the page doesn't jump when it loads: 1:1, 4:3, 16:9 or 3:4. Without it, its own size. */
  ratio?: ImageVariants["ratio"];
  /** With `ratio`: "cover" fills the shape and cuts the edges, "contain" shows all of it. @default "cover" */
  fit?: ImageVariants["fit"];
}

/** A picture. Loads when it is about to be seen. For a person, use `Avatar`. */
export function Image({ ratio, fit, className, ...props }: ImageProps) {
  return <img data-slot="image" loading="lazy" decoding="async" {...props} className={join(image({ ratio, fit }), className)} />;
}
