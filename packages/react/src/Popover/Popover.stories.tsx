import { Button, Popover, Text } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Popover.doc.stories";

const meta = {
  title: "Surfaces/Popover",
  component: Popover,
} satisfies Meta<typeof Popover>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Popover", {
  args: { "aria-label": "About this project", text: "Harbor moves the booking pages to the new design." },
  parts: { text: "Text.children" },
  off: { children: "it holds anything.", trigger: "it takes a `Button`.", isEntering: "the popover sets it while it opens." },
  needs: { "*": { isOpen: true } },
  render: ({ text, ...props }) => (
    <Popover trigger={<Button appearance="secondary">About</Button>} aria-label="About this project" {...props}>
      <Text>{text}</Text>
    </Popover>
  ),
});

export const Content = grouped(doc, "Popover", "Content");
export const Placement = grouped(doc, "Popover", "Placement");
