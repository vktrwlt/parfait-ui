import { Heading } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Heading.doc.stories";

const meta = {
  title: "Text/Heading",
  component: Heading,
} satisfies Meta<typeof Heading>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Heading", {
  args: { children: "Projects", level: 2 },
  render: ({ level, ...props }) => <Heading level={level} {...props} />,
});

export const Level = grouped(doc, "Heading", "Level");
export const Size = grouped(doc, "Heading", "Size");
export const Marketing = grouped(doc, "Heading", "Marketing");
export const Overflow = grouped(doc, "Heading", "Overflow");
