import type { Meta, StoryObj } from "@storybook/react-vite";
import { Distances } from "../pages/Distances";

export default { title: "Foundations/Spacing", tags: ["!autodocs"], parameters: { layout: "padded" } } satisfies Meta;

/** The distances every component uses, in the density chosen in the toolbar. */
export const AllDistances: StoryObj = { name: "Distances", render: () => <Distances /> };
