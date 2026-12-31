import { List } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./List.doc.stories";

const meta = {
  title: "Text/List",
  component: List,
} satisfies Meta<typeof List>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("List", {
  args: { items: ["Label each box", "Leave the screens", "Bring your badge"] },
  render: (props) => <List items={[]} {...props} />,
});

export const Marker = grouped(doc, "List", "Marker");
export const Content = grouped(doc, "List", "Content");
export const Size = grouped(doc, "List", "Size");
