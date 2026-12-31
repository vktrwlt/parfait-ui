import { SearchField } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./SearchField.doc.stories";

const meta = {
  title: "Inputs/SearchField",
  component: SearchField,
} satisfies Meta<typeof SearchField>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("SearchField", {
  args: { label: "Search projects", description: "By name or owner.", errorMessage: "Type at least 3 letters.", placeholder: "Harbor", value: "" },
  render: (props) => <SearchField {...props} />,
});

export const Label = grouped(doc, "SearchField", "Label");
export const State = grouped(doc, "SearchField", "State");
