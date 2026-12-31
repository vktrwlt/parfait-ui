import { AvatarGroup } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { pictures, playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./AvatarGroup.doc.stories";

const meta = {
  title: "Data display/AvatarGroup",
  component: AvatarGroup,
} satisfies Meta<typeof AvatarGroup>;

export default meta;

const items = [
  { name: "Ana Ruiz", src: pictures.Sunset },
  ...["Bo Chen", "Mia Wong", "Dana van Dijk", "Eli Novak", "Femi Ade", "Gus Lind"].map((name) => ({ name })),
];

/** Every prop, with a control. */
export const Playground = playground("AvatarGroup", {
  args: { "aria-label": "Members", items },
  ranges: { max: [0, 7] },
  tries: { total: "set it to more than the 7 people in `items`." },
  render: (props) => <AvatarGroup aria-label="Members" items={items} {...props} />,
});

export const Content = grouped(doc, "AvatarGroup", "Content");
export const Size = grouped(doc, "AvatarGroup", "Size");
