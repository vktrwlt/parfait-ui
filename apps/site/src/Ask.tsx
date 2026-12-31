import { Button, Card, CodeBlock, DatePicker, Dialog, Grid, Heading, Stack, Switch, Text, toast, ToggleGroup } from "@parfait-ui/react";
import { useState, type ReactNode } from "react";
import facts from "virtual:facts";

/** What an agent writes after it has read the answer, and the same thing for real. */
const results: Record<(typeof facts.answers)[number]["component"], { code: string; live: ReactNode }> = {
  Dialog: {
    code: `<Dialog
  role="alertdialog"
  title="Delete Harbor?"
  trigger={
    <Button appearance="danger">Delete</Button>
  }
  actions={<>
    <Button appearance="ghost" slot="close">
      Cancel
    </Button>
    <Button
      appearance="danger"
      slot="close"
      onPress={remove}
    >
      Delete project
    </Button>
  </>}
>
  <Text>You can't undo this.</Text>
</Dialog>`,
    live: (
      <Dialog
        role="alertdialog"
        trigger={<Button appearance="danger">Delete</Button>}
        title="Delete Harbor?"
        actions={
          <>
            <Button appearance="ghost" slot="close">
              Cancel
            </Button>
            <Button appearance="danger" slot="close" onPress={() => toast("Harbor deleted", { description: "Only pretend. There was no project." })}>
              Delete project
            </Button>
          </>
        }
      >
        <Text>You can't undo this.</Text>
      </Dialog>
    ),
  },
  DatePicker: { code: `<DatePicker label="Trip" isRange />`, live: <DatePicker label="Trip" isRange /> },
  Switch: {
    code: `<Switch defaultSelected>
  Email notifications
</Switch>`,
    live: <Switch defaultSelected>Email notifications</Switch>,
  },
};

const labels = { Dialog: "Delete a project", DatePicker: "Plan a trip", Switch: "Notifications" };

export function Ask() {
  const [picked, setPicked] = useState<string>(facts.answers[0]!.component);
  const answer = facts.answers.find((a) => a.component === picked)!;
  const { code, live } = results[answer.component];
  return (
    <Stack>
      <ToggleGroup
        aria-label="What to ask for"
        size="sm"
        isRequired
        value={[picked]}
        onChange={([next]) => next && setPicked(next)}
        options={facts.answers.map(({ component }) => ({ value: component, label: labels[component] }))}
      />
      <Grid columns={{ base: 1, lg: 2 }}>
        <Card>
          <Stack gap="title">
            <Heading level={3}>1. The agent asks</Heading>
            <Text>“{answer.need}”</Text>
          </Stack>
          <CodeBlock isWrapped title="What find_component answers" aria-label="Answer of find_component" code={answer.found} />
          <CodeBlock isWrapped title="What get_component says to avoid" aria-label="What to avoid" code={answer.avoid} />
        </Card>
        <Card>
          <Stack gap="title">
            <Heading level={3}>2. It writes one component</Heading>
            <Text>The label, the keys and the spacing are already in it. Try it.</Text>
          </Stack>
          <Stack key={picked} className="stage" align="center" justify="center" padding={6} bg="page" border="default" radius="control">
            {live}
          </Stack>
          <CodeBlock title="The code" aria-label="The code" code={code} />
        </Card>
      </Grid>
    </Stack>
  );
}
