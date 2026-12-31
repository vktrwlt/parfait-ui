import { Card, Carousel, Text } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

const cards = ["Harbor", "Quay", "Lighthouse"].map((name) => (
  <Card key={name}>
    <Text>{name}</Text>
  </Card>
));

const meta = {
  title: "Steps/Carousel",
  component: Carousel,
  parameters: { layout: "padded" },
  args: { "aria-label": "Places", items: cards },
} satisfies Meta<typeof Carousel>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Goes to the end and back. A button that turns off gives the focus to the list, so the keyboard isn't lost. */
const thereAndBack: Story["play"] = async ({ canvas, userEvent }) => {
  const [status, previous, next] = [canvas.getByRole("status"), canvas.getByRole("button", { name: "Previous" }), canvas.getByRole("button", { name: "Next" })];
  const list = canvas.getByRole("list");
  const says = (text: string) => waitFor(() => expect(status).toHaveTextContent(text), { timeout: 3000 });
  await says("1 of 3");
  await expect(previous).toBeDisabled();
  await userEvent.click(next);
  await says("2 of 3");
  await userEvent.click(next);
  await says("3 of 3");
  await waitFor(() => expect(next).toBeDisabled());
  await waitFor(() => expect(list).toHaveFocus());
  await userEvent.click(previous);
  await says("2 of 3");
  await expect(next).toBeEnabled();
};

export const ThereAndBack: Story = { play: thereAndBack };

export const RightToLeft: Story = {
  render: (args) => (
    <div dir="rtl">
      <Carousel {...args} />
    </div>
  ),
  play: thereAndBack,
};

export const SeveralAtOnce: Story = {
  args: { itemsPerView: 2 },
  play: async ({ canvas, userEvent }) => {
    const says = (text: string) => waitFor(() => expect(canvas.getByRole("status")).toHaveTextContent(text), { timeout: 3000 });
    await says("1–2 of 3");
    await userEvent.click(canvas.getByRole("button", { name: "Next" }));
    await says("2–3 of 3");
  },
};
