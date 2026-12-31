import { Card, ContextMenu, Text } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./ContextMenu.doc.stories";

const meta = {
  title: "Navigation/ContextMenu",
  component: ContextMenu,
} satisfies Meta<typeof ContextMenu>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("ContextMenu", {
  args: {
    "aria-label": "Actions for Harbor",
    items: [{ label: "Rename", shortcut: "F2" }, { label: "See history" }, "separator", { label: "Delete", tone: "danger" }],
  },
  off: { menu: "it takes a `Menu` made by hand." },
  tries: { "aria-label": "right-click the card. Screen readers say it." },
  render: (props) => (
    <ContextMenu aria-label="Actions for Harbor" {...props}>
      <Card gap="title">
        <Text weight="bold">Harbor</Text>
        <Text color="muted">Right-click for actions</Text>
      </Card>
    </ContextMenu>
  ),
});

export const Content = grouped(doc, "ContextMenu", "Content");
