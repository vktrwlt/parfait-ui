import { Card, Grid } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Grid.doc.stories";

const meta = {
  title: "Layout/Grid",
  component: Grid,
} satisfies Meta<typeof Grid>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Grid", {
  args: { columns: 3 },
  off: { children: "it holds anything." },
  render: (props) => (
    <Grid {...props}>
      {["One", "Two", "Three", "Four", "Five"].map((text) => (
        <Card key={text} padding={4}>
          {text}
        </Card>
      ))}
    </Grid>
  ),
});

export const Columns = grouped(doc, "Grid", "Columns");
