/** Groups, items that stay picked, shortcuts and a submenu. */
import { Button, Menu } from "@parfait-ui/react";

export function ViewMenu(props: { onSort: (by: string) => void; onColumns: (columns: string[]) => void }) {
  return (
    <Menu
      trigger={<Button appearance="secondary">View</Button>}
      items={[
        {
          title: "Sort by",
          selectionMode: "single",
          defaultValue: ["name"],
          onChange: ([by]) => by && props.onSort(by),
          items: [
            { label: "Name", value: "name" },
            { label: "Last change", value: "date" },
          ],
        },
        {
          title: "Columns",
          selectionMode: "multiple",
          defaultValue: ["owner"],
          onChange: props.onColumns,
          items: [
            { label: "Owner", value: "owner" },
            { label: "Size", value: "size" },
          ],
        },
        {
          "aria-label": "More",
          items: [
            { label: "Print", shortcut: "Ctrl+P" },
            { label: "Share", items: [{ label: "Copy link" }, { label: "Send by email" }] },
          ],
        },
      ]}
    />
  );
}
