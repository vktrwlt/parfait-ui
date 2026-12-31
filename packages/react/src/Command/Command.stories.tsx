import { Card, Command } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Command.doc.stories";

const meta = {
  title: "Navigation/Command",
  component: Command,
} satisfies Meta<typeof Command>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Command", {
  args: {
    "aria-label": "Quick actions",
    placeholder: "What do you want to do?",
    items: [
      { title: "Do", items: [{ label: "Upload a file", shortcut: "Ctrl+U" }, { label: "Invite someone" }, { label: "Delete everything", tone: "danger" }] },
    ],
  },
  tries: { emptyMessage: "type something that matches nothing." },
  render: (props) => (
    <Card padding={0} maxWidth="sm">
      <Command aria-label="Quick actions" {...props} />
    </Card>
  ),
});

export const Place = grouped(doc, "Command", "Place");
export const Selection = grouped(doc, "Command", "Selection");
export const Tone = grouped(doc, "Command", "Tone");
