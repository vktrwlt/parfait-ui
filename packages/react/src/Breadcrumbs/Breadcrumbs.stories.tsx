import { Breadcrumbs } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";

const meta = {
  title: "Navigation/Breadcrumbs",
  component: Breadcrumbs,
} satisfies Meta<typeof Breadcrumbs>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Breadcrumbs", {
  args: { items: [{ label: "Home", href: "/" }, { label: "Projects", href: "/projects" }, { label: "Harbor" }] },
  render: (props) => <Breadcrumbs {...props} />,
});
