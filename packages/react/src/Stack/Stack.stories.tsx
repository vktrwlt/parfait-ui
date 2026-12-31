import { Card, Stack } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Stack.doc.stories";

const meta = {
  title: "Layout/Stack",
  component: Stack,
} satisfies Meta<typeof Stack>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Stack", {
  args: { gap: "Not set", direction: "Not set" },
  off: { children: "it holds anything." },
  render: (props) => (
    <Stack {...props}>
      {["One", "Two", "Three"].map((text) => (
        <Card key={text} padding={4}>
          {text}
        </Card>
      ))}
    </Stack>
  ),
});

export const Direction = grouped(doc, "Stack", "Direction");
export const Arrangement = grouped(doc, "Stack", "Arrangement");
