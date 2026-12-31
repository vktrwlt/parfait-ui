import { CodeBlock } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SaveCode } from "./examples/basic";
import { ChangeCode } from "./examples/diff";
import { FailedOutput } from "./examples/output";

const meta = {
  title: "Text/CodeBlock",
  component: CodeBlock,
  parameters: { layout: "padded" },
} satisfies Meta<typeof CodeBlock>;

export default meta;

// The files agents read, so what they copy is what we test.
type Story = StoryObj;

export const File: Story = { render: () => <SaveCode /> };

export const Diff: Story = { render: () => <ChangeCode /> };

export const Output: Story = {
  render: () => (
    <FailedOutput
      output={
        "Error: the server at files.example.com took longer than 30 seconds to answer, so the upload of plan.pdf was stopped.\n    at send (upload.js:48)"
      }
    />
  ),
};

export const LongLines: Story = {
  render: () => (
    <CodeBlock
      code={
        "pnpm add @parfait-ui/react @parfait-ui/styles @parfait-ui/tokens react@19 react-dom@19 react-aria-components @internationalized/date --save-exact --workspace-root --reporter=append-only --prefer-offline"
      }
    />
  ),
};

export const Command: Story = {
  render: () => <CodeBlock aria-label="Install" code="pnpm add @parfait-ui/react" />,
};

export const Wrapped: Story = {
  render: () => (
    <CodeBlock
      aria-label="Log"
      isWrapped
      code="The upload of plan.pdf stopped because the server at files.example.com took longer than 30 seconds to answer."
    />
  ),
};
