import { Button, toast, Toaster } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Toaster.doc.stories";

const meta = {
  title: "Feedback/Toaster",
  component: Toaster,
  // The docs page has the Playground's. Alone, each story needs one.
  decorators: [
    (Story, { viewMode, name }) => (
      <>
        <Story />
        {viewMode === "story" && name !== "Playground" && <Toaster />}
      </>
    ),
  ],
} satisfies Meta<typeof Toaster>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Toaster", {
  args: { message: "Project saved", description: "Everyone can see it now.", tone: "success", action: "Undo" },
  extras: {
    message: { type: "string", description: "The first thing `toast()` takes." },
    description: { type: "ReactNode", description: "More about it, under the message." },
    tone: { type: '"info" | "success" | "warning" | "danger"', description: 'A "danger" stays until someone closes it.' },
    action: { type: "string", description: "The text on a button. The message then stays until someone answers." },
  },
  tries: { "*": "press the button." },
  render: ({ message, description, tone, action, ...props }) => (
    <>
      <Button onPress={() => toast(message ?? "Project saved", { tone, description, action: action && { label: action, onPress: () => {} } })}>
        Show a message
      </Button>
      <Toaster {...props} />
    </>
  ),
});

export const Tone = grouped(doc, "Toaster", "Tone");
export const Actions = grouped(doc, "Toaster", "Actions");
