import { Stack, Text } from "@parfait-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { InviteDialog } from "../../../packages/react/patterns/form-in-dialog";
import { PeopleList } from "../../../packages/react/patterns/list";
import { TasksPage } from "../../../packages/react/patterns/page";
import { LandingPage as Landing } from "../../../packages/react/patterns/landing-page";
import { SignUpForm } from "../../../packages/react/patterns/form";

// The same files agents read, so what they copy is what we test.
// In a group of its own, because Storybook puts a page without one above all the groups.
export default { title: "Patterns/Page examples", id: "patterns" } satisfies Meta;
type Story = StoryObj;

/** Pretend server: refuses taken@example.com. */
function useServer() {
  const [calls, setCalls] = useState(0);
  const send = async (email: string) => {
    setCalls((n) => n + 1);
    await new Promise((resolve) => setTimeout(resolve, 400));
    if (email === "taken@example.com") throw new Error("This email is already used.");
  };
  return {
    send,
    status: (
      <Text size="label" color="muted">
        Sent {calls} times. Try taken@example.com for an error.
      </Text>
    ),
  };
}

export const Form: Story = {
  render: function Render() {
    const { send, status } = useServer();
    return (
      <Stack gap="section">
        <SignUpForm signUp={(data) => send(String(data.get("email")))} />
        {status}
      </Stack>
    );
  },
};

export const FormInDialog: Story = {
  render: function Render() {
    const { send, status } = useServer();
    return (
      <Stack align="start">
        <InviteDialog invite={send} />
        {status}
      </Stack>
    );
  },
};

export const List: Story = {
  parameters: { layout: "padded" },
  render: function Render() {
    const [people, setPeople] = useState([
      { id: "1", name: "Ana Ruiz", email: "ana@example.com", role: "Editor" },
      { id: "2", name: "Bo Chen", email: "bo@example.com", role: "Viewer" },
    ]);
    return <PeopleList people={people} onRemove={(id) => setPeople(people.filter((p) => p.id !== id))} />;
  },
};

/** The first load fails, to show the error. Try again works. */
export const Page: Story = {
  parameters: { layout: "fullscreen" },
  render: function Render() {
    const [server] = useState(() => {
      let loads = 0;
      const wait = () => new Promise((resolve) => setTimeout(resolve, 400));
      return {
        load: async () => {
          await wait();
          if (loads++ === 0) throw new Error("offline");
          return [
            { id: "1", title: "Book the room", done: true },
            { id: "2", title: "Send the invites", done: false },
          ];
        },
        remove: wait as () => Promise<void>,
      };
    });
    return <TasksPage {...server} />;
  },
};

export const LandingPage: Story = { parameters: { layout: "fullscreen" }, render: () => <Landing onStart={() => {}} /> };
