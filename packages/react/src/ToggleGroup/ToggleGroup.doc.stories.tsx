import { Stack, ToggleGroup } from "@parfait-ui/react";
import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ViewPicker } from "./examples/basic";
import { TextStyle } from "./examples/multiple";

const meta = {
  title: "Inputs/ToggleGroup",
  component: ToggleGroup,
} satisfies Meta<typeof ToggleGroup>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const PickOne: Story = {
  render: function Render() {
    const [view, setView] = useState("board");
    return <ViewPicker view={view} onChange={setView} />;
  },
};

export const Multiple: Story = { render: () => <TextStyle onChange={() => {}} /> };

export const Sizes: Story = {
  render: () => (
    <Stack>
      <ToggleGroup
        aria-label="View, small"
        size="sm"
        defaultValue={["list"]}
        options={[
          { value: "list", label: "List" },
          { value: "board", label: "Board" },
        ]}
      />
      <ToggleGroup
        aria-label="View, medium"
        size="md"
        defaultValue={["list"]}
        options={[
          { value: "list", label: "List" },
          { value: "board", label: "Board" },
        ]}
      />
      <ToggleGroup
        aria-label="View, large"
        size="lg"
        defaultValue={["list"]}
        options={[
          { value: "list", label: "List" },
          { value: "board", label: "Board" },
        ]}
      />
    </Stack>
  ),
};

export const Disabled: Story = {
  render: () => (
    <ToggleGroup
      aria-label="View"
      isDisabled
      defaultValue={["list"]}
      options={[
        { value: "list", label: "List" },
        { value: "board", label: "Board" },
      ]}
    />
  ),
};
