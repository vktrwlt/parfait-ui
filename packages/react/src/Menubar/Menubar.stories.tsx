import { Menubar } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Menubar.doc.stories";

const meta = {
  title: "Navigation/Menubar",
  component: Menubar,
} satisfies Meta<typeof Menubar>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Menubar", {
  args: {
    "aria-label": "Document",
    items: [
      { label: "File", items: [{ label: "Save", shortcut: "Ctrl+S" }, { label: "Print" }] },
      { label: "Edit", items: [{ label: "Undo" }] },
    ],
  },
  render: (props) => <Menubar aria-label="Document" {...props} />,
});

export const Content = grouped(doc, "Menubar", "Content");
