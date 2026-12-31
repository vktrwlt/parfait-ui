import { Button, Menu } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Menu.doc.stories";

const meta = {
  title: "Navigation/Menu",
  component: Menu,
} satisfies Meta<typeof Menu>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Menu", {
  args: {
    shouldCloseOnSelect: true,
    shouldFocusWrap: true,
    "aria-label": "Actions",
    items: [
      { label: "Rename", shortcut: "F2" },
      { label: "Move", isDisabled: true },
      { label: "Share", items: [{ label: "Copy link" }] },
      "separator",
      { label: "Delete", tone: "danger" },
    ],
  },
  off: { autoFocus: "a menu that a button opens always takes the focus.", trigger: "it takes a `Button`." },
  needs: { "*": { isOpen: true } },
  tries: { shouldCloseOnSelect: "open it, then pick something.", shouldFocusWrap: "open it, then press the up arrow." },
  render: (props) => <Menu trigger={<Button appearance="secondary">Actions</Button>} {...props} />,
});

export const Tone = grouped(doc, "Menu", "Tone");
export const Selection = grouped(doc, "Menu", "Selection");
export const Content = grouped(doc, "Menu", "Content");
export const Trigger = grouped(doc, "Menu", "Trigger");
export const State = grouped(doc, "Menu", "State");
