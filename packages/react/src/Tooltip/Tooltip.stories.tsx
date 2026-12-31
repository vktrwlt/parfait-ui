import { Button, Tooltip } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Tooltip.doc.stories";

const meta = {
  title: "Surfaces/Tooltip",
  component: Tooltip,
} satisfies Meta<typeof Tooltip>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Tooltip", {
  args: { children: "Copy link" },
  off: { trigger: "it takes a `Button`." },
  needs: { children: { isOpen: true }, placement: { isOpen: true }, "data-testid": { isOpen: true } },
  render: ({ children, ...props }) => (
    <Tooltip trigger={<Button appearance="secondary">Copy</Button>} {...props}>
      {children}
    </Tooltip>
  ),
});

export const Content = grouped(doc, "Tooltip", "Content");
export const Placement = grouped(doc, "Tooltip", "Placement");
