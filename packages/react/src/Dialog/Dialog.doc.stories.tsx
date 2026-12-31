import { Button, Dialog, Field, Table } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Surfaces/Dialog",
  component: Dialog,
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
} satisfies Meta<typeof Dialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithForm: Story = {
  render: (args) => (
    <Dialog
      trigger={<Button>Rename project</Button>}
      title="Rename project"
      {...args}
      actions={
        <>
          <Button appearance="ghost" slot="close">
            Cancel
          </Button>
          <Button slot="close">Rename</Button>
        </>
      }
    >
      <Field label="Name" autoFocus defaultValue="Harbor" />
    </Dialog>
  ),
};

export const Confirmation: Story = {
  args: { role: "alertdialog", size: "sm" },
  render: (args) => (
    <Dialog
      trigger={<Button appearance="danger">Delete project</Button>}
      title="Delete this project?"
      {...args}
      actions={
        <>
          <Button appearance="ghost" slot="close" autoFocus>
            Keep it
          </Button>
          <Button appearance="danger" slot="close">
            Delete
          </Button>
        </>
      }
    >
      You can't undo this.
    </Dialog>
  ),
};

export const LongContent: Story = {
  render: (args) => (
    <Dialog trigger={<Button appearance="secondary">Read terms</Button>} title="Terms" {...args} actions={<Button slot="close">Done</Button>}>
      {Array.from({ length: 40 }, (_, i) => (
        <p key={i}>Paragraph {i + 1}</p>
      ))}
    </Dialog>
  ),
};

export const Large: Story = {
  render: () => (
    <Dialog trigger={<Button appearance="secondary">Compare plans</Button>} title="Compare plans" size="lg" actions={<Button slot="close">Done</Button>}>
      <Table
        aria-label="Plans"
        rows={[
          { plan: "Free", price: "$0" },
          { plan: "Team", price: "$12" },
        ]}
        getKey={(row) => row.plan}
        columns={[
          { id: "plan", title: "Plan", value: (row) => row.plan, isRowHeader: true },
          { id: "price", title: "Price", value: (row) => row.price, align: "end" },
        ]}
      />
    </Dialog>
  ),
};
