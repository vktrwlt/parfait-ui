import { Button, ButtonGroup } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./ButtonGroup.doc.stories";

const meta = {
  title: "Inputs/ButtonGroup",
  component: ButtonGroup,
} satisfies Meta<typeof ButtonGroup>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("ButtonGroup", {
  args: { "aria-label": "Move the dates", appearance: "secondary" },
  parts: { appearance: "Button.appearance", size: "Button.size", isDisabled: "Button.isDisabled" },
  render: ({ appearance, size, isDisabled, ...props }) => (
    <ButtonGroup aria-label="Move the dates" {...props}>
      {["Back a week", "Today", "Forward a week"].map((text) => (
        <Button key={text} appearance={appearance} size={size} isDisabled={isDisabled}>
          {text}
        </Button>
      ))}
    </ButtonGroup>
  ),
});

export const Content = grouped(doc, "ButtonGroup", "Content");
