import { IconMinus, IconPlus } from "@parfait-ui/icons";
import { Button, ButtonGroup } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { RangeButtons } from "./examples/basic";
import { SaveButton } from "./examples/split-button";

const meta = {
  title: "Inputs/ButtonGroup",
  component: ButtonGroup,
} satisfies Meta<typeof ButtonGroup>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const Joined: Story = { render: () => <RangeButtons onMove={() => {}} /> };

export const SplitButton: Story = { render: () => <SaveButton onSave={() => {}} onSaveCopy={() => {}} /> };

export const Icons: Story = {
  render: () => (
    <ButtonGroup aria-label="Zoom">
      <Button appearance="secondary" aria-label="Zoom out">
        <IconMinus />
      </Button>
      <Button appearance="secondary" aria-label="Zoom in">
        <IconPlus />
      </Button>
    </ButtonGroup>
  ),
};
