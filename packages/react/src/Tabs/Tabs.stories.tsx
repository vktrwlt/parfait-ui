import { Tabs } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground, same } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Tabs.doc.stories";

const meta = {
  title: "Navigation/Tabs",
  component: Tabs,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Tabs>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Tabs", {
  args: {
    "aria-label": "Project",
    value: "overview",
    items: [
      { value: "overview", label: "Overview", content: "What changed since yesterday." },
      { value: "people", label: "People", content: "Ana and Bo work on this." },
      { value: "files", label: "Files", content: "Twelve files.", isDisabled: true },
    ],
  },
  choices: { value: same("overview", "people") },
  tries: { keyboardActivation: "press a tab, then an arrow key.", shouldFocusWrap: "press the last tab, then the right arrow." },
  render: ({ value = "overview", ...props }) => <Tabs {...props} value={value} />,
});

export const Length = grouped(doc, "Tabs", "Length");
export const State = grouped(doc, "Tabs", "State");
