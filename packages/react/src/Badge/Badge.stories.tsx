import { Badge } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Badge.doc.stories";

const meta = {
  title: "Data display/Badge",
  component: Badge,
} satisfies Meta<typeof Badge>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Badge", { args: { children: "On time" }, render: (props) => <Badge {...props} /> });

export const Tone = grouped(doc, "Badge", "Tone");
