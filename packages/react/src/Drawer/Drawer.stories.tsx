import { Button, Drawer } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Drawer.doc.stories";

const meta = {
  title: "Surfaces/Drawer",
  component: Drawer,
} satisfies Meta<typeof Drawer>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Drawer", {
  args: { isDismissable: true, title: "Edit project", children: "The page stays in sight beside the drawer." },
  off: { isEntering: "the drawer sets it while it opens." },
  needs: { "*": { isOpen: true } },
  tries: { isDismissable: "open it, then click outside.", isKeyboardDismissDisabled: "open it, then press Escape." },
  render: (props) => (
    <Drawer
      trigger={<Button appearance="secondary">Edit project</Button>}
      actions={
        <>
          <Button appearance="ghost" slot="close">
            Cancel
          </Button>
          <Button slot="close">Save</Button>
        </>
      }
      {...props}
    />
  ),
});

export const Placement = grouped(doc, "Drawer", "Placement");
