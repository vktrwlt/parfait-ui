import { Pagination } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";

const meta = {
  title: "Navigation/Pagination",
  component: Pagination,
} satisfies Meta<typeof Pagination>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Pagination", {
  args: { page: 3, pageCount: 12, getHref: "Not set" },
  choices: { getHref: { "Links to #page": (page: number) => `#page-${page}` } },
  ranges: { page: [1, 100], pageCount: [1, 100] },
  render: ({ page, pageCount, ...props }) => <Pagination page={page} pageCount={pageCount} {...props} />,
});
