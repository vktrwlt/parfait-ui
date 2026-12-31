import { Link } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Link.doc.stories";

const meta = {
  title: "Text/Link",
  component: Link,
} satisfies Meta<typeof Link>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Link", { args: { children: "See all projects", href: "#projects" }, render: (props) => <Link {...props} /> });

export const Place = grouped(doc, "Link", "Place");
export const State = grouped(doc, "Link", "State");
