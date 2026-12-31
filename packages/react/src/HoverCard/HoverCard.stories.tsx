import { HoverCard, Link, Stack, Text } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./HoverCard.doc.stories";

const meta = {
  title: "Surfaces/HoverCard",
  component: HoverCard,
} satisfies Meta<typeof HoverCard>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("HoverCard", {
  args: { text: "Leads the Harbor project from Lisbon." },
  parts: { text: "Text.children" },
  off: { children: "it holds anything.", trigger: "it takes a `Link`." },
  needs: { "*": { isOpen: true } },
  render: ({ text, ...props }) => (
    <HoverCard trigger={<Link href="#ana">Ana Silva</Link>} {...props}>
      <Stack gap="title">
        <Text weight="bold">Ana Silva</Text>
        <Text size="label" color="muted">
          {text}
        </Text>
      </Stack>
    </HoverCard>
  ),
});

export const Content = grouped(doc, "HoverCard", "Content");
export const Placement = grouped(doc, "HoverCard", "Placement");
