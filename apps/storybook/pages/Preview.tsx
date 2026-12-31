import { Canvas } from "@storybook/addon-docs/blocks";
import type { ComponentProps } from "react";

/** A story in a box, with its code under it. page.css spaces it. */
export const Preview = ({ of, code }: Pick<ComponentProps<typeof Canvas>, "of"> & { code?: string }) => (
  <div className="preview">
    <Canvas of={of} source={code ? { code, language: "tsx" } : undefined} />
  </div>
);
