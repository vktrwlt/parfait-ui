import { Switch } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Switch.doc.stories";

const meta = {
  title: "Inputs/Switch",
  component: Switch,
} satisfies Meta<typeof Switch>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Switch", { args: { children: "Email alerts", value: "on" }, render: (props) => <Switch {...props} /> });

export const State = grouped(doc, "Switch", "State");
