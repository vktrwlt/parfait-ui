import { Spinner } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Spinner.doc.stories";

const meta = {
  title: "Feedback/Spinner",
  component: Spinner,
} satisfies Meta<typeof Spinner>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Spinner", { render: (props) => <Spinner {...props} /> });

export const Size = grouped(doc, "Spinner", "Size");
export const Content = grouped(doc, "Spinner", "Content");
