import { Button, DataTable, Dialog, Menu } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, screen, waitFor, within } from "storybook/test";

const meta = { title: "Steps/DataTable", component: DataTable, parameters: { layout: "padded" } } satisfies Meta<typeof DataTable>;

export default meta;

const names = ["Harbor", "Quay", "Pier", "Marina"];

/** Deletes ticked rows once a dialog has asked, and one row from its menu at once. */
function Boats() {
  const [rows, setRows] = useState(names);
  const [asking, setAsking] = useState<string[]>();
  return (
    <>
      <DataTable
        aria-label="Projects"
        rows={rows}
        getKey={(name) => name}
        columns={[
          { id: "name", title: "Name", value: (name) => name, isRowHeader: true },
          {
            id: "actions",
            title: "Actions",
            cell: (name) => (
              <Menu
                trigger={<Button aria-label={`Actions for ${name}`}>Actions</Button>}
                items={[{ label: "Delete", tone: "danger", onAction: () => setRows((all) => all.filter((n) => n !== name)) }]}
              />
            ),
          },
        ]}
        isSelectable
        selectionActions={(keys) => (
          <Button appearance="danger" onPress={() => setAsking(keys)}>
            Delete ticked
          </Button>
        )}
      />
      <Dialog
        title="Delete them?"
        role="alertdialog"
        isOpen={!!asking}
        onOpenChange={() => setAsking(undefined)}
        actions={
          <Button appearance="danger" slot="close" onPress={() => setRows((all) => all.filter((name) => !asking?.includes(name)))}>
            Yes, delete
          </Button>
        }
      >
        You can't undo this.
      </Dialog>
    </>
  );
}

type Story = StoryObj;

export const FocusAfterDeletingTicked: Story = {
  render: () => <Boats />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("checkbox", { name: "Select Quay" }));
    await userEvent.click(canvas.getByRole("button", { name: "Delete ticked" }));
    await userEvent.click(await screen.findByRole("button", { name: "Yes, delete" }));
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
    await waitFor(() => expect(canvas.getByRole("checkbox", { name: "Select all" })).toHaveFocus());
    await expect(canvas.queryByRole("row", { name: /Quay/ })).toBeNull();
  },
};

export const FocusAfterDeletingOne: Story = {
  render: () => <Boats />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Actions for Quay" }));
    await userEvent.click(await screen.findByRole("menuitem", { name: "Delete" }));
    // The row that took its place.
    await waitFor(() => expect(canvas.getByRole("button", { name: "Actions for Pier" })).toHaveFocus());
    await userEvent.click(canvas.getByRole("button", { name: "Actions for Marina" }));
    await userEvent.click(await screen.findByRole("menuitem", { name: "Delete" }));
    // It was the last one, so the row before it.
    await waitFor(() => expect(canvas.getByRole("button", { name: "Actions for Pier" })).toHaveFocus());
  },
};

/** Nothing is off to the side, and it is still a table for screen readers. */
export const OnAPhone: Story = {
  globals: { viewport: { value: "mobile1" } },
  render: () => <Boats />,
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByRole("table").parentElement!;
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
    const row = canvas.getByRole("row", { name: /Quay/ });
    await expect(within(row).getByRole("rowheader", { name: "Quay" })).toBeVisible();
    const [tick, button] = [within(row).getByRole("checkbox"), within(row).getByRole("button")];
    await expect(button.getBoundingClientRect().right).toBeLessThanOrEqual(innerWidth);
    await expect(button.getBoundingClientRect().top).toBeLessThan(tick.closest("label")!.getBoundingClientRect().bottom);
    await userEvent.click(canvas.getByRole("button", { name: "Name" }));
    await expect(canvas.getByRole("columnheader", { name: "Name" })).toHaveAttribute("aria-sort", "ascending");
    await expect(canvas.getByRole("columnheader", { name: "Actions" })).toBeInTheDocument();
  },
};

export const FocusLeftAlone: Story = {
  render: () => <Boats />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("checkbox", { name: "Select Quay" }));
    await userEvent.click(canvas.getByRole("button", { name: "Delete ticked" }));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(canvas.getByRole("button", { name: "Delete ticked" })).toHaveFocus());
  },
};
