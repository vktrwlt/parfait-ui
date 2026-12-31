import { TagGroup } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./TagGroup.doc.stories";

const meta = {
  title: "Data display/TagGroup",
  component: TagGroup,
} satisfies Meta<typeof TagGroup>;

export default meta;

const items = [
  { value: "open", label: "Status: Open" },
  { value: "design", label: "Team: Design" },
  { value: "week", label: "Due this week" },
];

/** Every prop, with a control. */
export const Playground = playground("TagGroup", {
  args: { label: "Filters", items },
  needs: { emptyMessage: { items: [] } },
  render: (props) => <TagGroup items={items} {...props} />,
});

export const Content = grouped(doc, "TagGroup", "Content");
export const State = grouped(doc, "TagGroup", "State");
