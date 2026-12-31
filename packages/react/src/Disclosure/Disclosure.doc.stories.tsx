import { Disclosure } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Questions } from "./examples/basic";

const meta = {
  title: "Surfaces/Disclosure",
  component: Disclosure,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Disclosure>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const OneAtATime: Story = { render: () => <Questions /> };

/** One by itself. */
export const Alone: Story = {
  render: () => <Disclosure title="More settings">Nothing here yet.</Disclosure>,
};

export const SeveralOpen: Story = {
  render: () => (
    <Disclosure.Group
      allowsMultipleExpanded
      defaultValue={["size", "care"]}
      items={[
        { value: "size", title: "Size", content: "120 by 60 centimeters." },
        { value: "care", title: "Care", content: "Wipe with a damp cloth." },
      ]}
    />
  ),
};

export const StartsOpen: Story = {
  render: () => (
    <Disclosure title="Details" defaultExpanded>
      Sent on 17 December by Ana Silva.
    </Disclosure>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Disclosure title="History" isDisabled>
      Nothing yet.
    </Disclosure>
  ),
};
