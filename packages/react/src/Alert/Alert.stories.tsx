import { Alert, Button } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Alert.doc.stories";

const meta = {
  title: "Feedback/Alert",
  component: Alert,
} satisfies Meta<typeof Alert>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Alert", {
  args: { title: "Your trial ends in 3 days", children: "Add a card to keep your projects.", actions: "Button" },
  choices: {
    actions: {
      Button: (
        <Button size="sm" appearance="secondary">
          Add a card
        </Button>
      ),
    },
  },
  render: (props) => <Alert {...props} />,
});

export const Tone = grouped(doc, "Alert", "Tone");
export const Content = grouped(doc, "Alert", "Content");
