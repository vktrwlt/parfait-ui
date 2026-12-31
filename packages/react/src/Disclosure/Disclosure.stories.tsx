import { Box, Disclosure } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Disclosure.doc.stories";

const meta = {
  title: "Surfaces/Disclosure",
  component: Disclosure,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Disclosure>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Disclosure", {
  args: { title: "Can I change my plan?", children: "Yes, at any time." },
  ranges: { level: [1, 6] },
  needs: { children: { isExpanded: true } },
  off: { value: "it only does something inside a `Disclosure.Group`." },
  render: (props) => (
    <Box maxWidth="sm">
      <Disclosure {...props} />
    </Box>
  ),
});

export const Grouping = grouped(doc, "Disclosure", "Grouping");
export const State = grouped(doc, "Disclosure", "State");
