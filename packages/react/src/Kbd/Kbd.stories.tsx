import { Kbd } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Kbd.doc.stories";

const meta = {
  title: "Text/Kbd",
  component: Kbd,
} satisfies Meta<typeof Kbd>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Kbd", { args: { children: "Ctrl K" }, render: (props) => <Kbd {...props} /> });

export const Place = grouped(doc, "Kbd", "Place");
