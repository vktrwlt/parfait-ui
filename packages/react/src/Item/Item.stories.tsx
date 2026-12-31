import { Badge, Box, Button, Item, Stack } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { icons, playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Item.doc.stories";

const meta = {
  title: "Data display/Item",
  component: Item,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Item>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Item", {
  args: { title: "Harbor", children: "Changed 2 hours ago", media: "Folder", actions: "Badge", appearance: "outline", onPress: undefined },
  choices: {
    media: icons,
    actions: {
      Badge: <Badge tone="success">On time</Badge>,
      Button: (
        <Button size="sm" appearance="secondary">
          Open
        </Button>
      ),
    },
  },
  render: ({ title, as, ...props }) => (
    <Box style={{ width: 360, maxWidth: "100%" }}>
      <Stack as={as === "li" ? "ul" : "div"}>
        <Item as={as} title={title} {...props} />
      </Stack>
    </Box>
  ),
});

export const Appearance = grouped(doc, "Item", "Appearance");
export const Content = grouped(doc, "Item", "Content");
