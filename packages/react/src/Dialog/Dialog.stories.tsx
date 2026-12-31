import { Button, Dialog } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Dialog.doc.stories";

const meta = {
  title: "Surfaces/Dialog",
  component: Dialog,
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
} satisfies Meta<typeof Dialog>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Dialog", {
  args: { isDismissable: true, title: "Rename project", children: "Everyone in the project sees the new name." },
  off: { isEntering: "the dialog sets it while it opens." },
  needs: { "*": { isOpen: true } },
  tries: { isDismissable: "open it, then click outside.", isKeyboardDismissDisabled: "open it, then press Escape." },
  render: (props) => (
    <Dialog
      trigger={<Button>Rename project</Button>}
      actions={
        <>
          <Button appearance="ghost" slot="close">
            Cancel
          </Button>
          <Button slot="close">Rename</Button>
        </>
      }
      {...props}
    />
  ),
});

export const Size = grouped(doc, "Dialog", "Size");
export const Content = grouped(doc, "Dialog", "Content");
