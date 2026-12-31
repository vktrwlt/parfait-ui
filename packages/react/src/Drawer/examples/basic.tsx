/** Details and a form at the side, with the page still in sight. */
import { Button, Drawer, Field } from "@parfait-ui/react";

export function EditProject(props: { placement?: "start" | "end" | "bottom" }) {
  return (
    <Drawer
      trigger={<Button appearance="secondary">Edit project</Button>}
      title="Edit project"
      placement={props.placement}
      actions={
        <>
          <Button appearance="ghost" slot="close">
            Cancel
          </Button>
          <Button slot="close">Save</Button>
        </>
      }
    >
      <Field label="Name" name="name" defaultValue="Harbor" />
      <Field label="About" name="about" isMultiline rows={4} />
    </Drawer>
  );
}
