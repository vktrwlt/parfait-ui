/** Filters that open from a button. */
import { Button, CheckboxGroup, Popover, Stack } from "@parfait-ui/react";

export function StatusFilter() {
  return (
    <Popover trigger={<Button appearance="secondary">Filter</Button>} aria-label="Filter projects">
      <CheckboxGroup
        label="Status"
        defaultValue={["active"]}
        options={[
          { value: "active", label: "Active" },
          { value: "paused", label: "Paused" },
          { value: "done", label: "Done" },
        ]}
      />
      <Stack direction="row" justify="end">
        <Button slot="close" size="sm">
          Close
        </Button>
      </Stack>
    </Popover>
  );
}
