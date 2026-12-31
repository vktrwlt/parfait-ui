/** The commands of an editor. */
import { Menubar } from "@parfait-ui/react";

export function EditorMenus(props: { onSave: () => void; onPanels: (panels: string[]) => void }) {
  return (
    <Menubar
      aria-label="Document"
      items={[
        {
          label: "File",
          items: [
            { label: "New" },
            { label: "Save", shortcut: "Ctrl+S", onAction: props.onSave },
            { label: "Export", items: [{ label: "PDF" }, { label: "Markdown" }] },
          ],
        },
        {
          label: "Edit",
          items: [
            { label: "Undo", shortcut: "Ctrl+Z" },
            { label: "Redo", shortcut: "Ctrl+Y", isDisabled: true },
          ],
        },
        {
          label: "View",
          items: [
            {
              title: "Panels",
              selectionMode: "multiple",
              defaultValue: ["outline"],
              onChange: props.onPanels,
              items: [
                { label: "Outline", value: "outline" },
                { label: "Comments", value: "comments" },
              ],
            },
          ],
        },
      ]}
    />
  );
}
