import { Avatar } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { pictures, playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Avatar.doc.stories";

const meta = {
  title: "Data display/Avatar",
  component: Avatar,
} satisfies Meta<typeof Avatar>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Avatar", {
  args: { name: "Ana Silva" },
  choices: { src: pictures },
  needs: { isDecorative: { src: "Not set" } },
  render: ({ name, ...props }) => <Avatar name={name} {...props} />,
});

export const Content = grouped(doc, "Avatar", "Content");
export const Size = grouped(doc, "Avatar", "Size");
