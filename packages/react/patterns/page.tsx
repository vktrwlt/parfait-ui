/** A page: centered, summary numbers, a filter, and loading, empty, error and success messages (in place of a toast). */
import { Alert, Box, Button, Card, Grid, Heading, Select, Stack, Text } from "@parfait-ui/react";
import { useEffect, useState } from "react";

type Task = { id: string; title: string; done: boolean };

export function TasksPage({ load, remove }: { load: () => Promise<Task[]>; remove: (id: string) => Promise<void> }) {
  const [tasks, setTasks] = useState<Task[]>();
  const [show, setShow] = useState("all");
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [removing, setRemoving] = useState<string>();
  const [message, setMessage] = useState<{ tone: "success" | "danger"; text: string }>();

  async function refresh() {
    setLoading(true);
    try {
      setTasks(await load());
      setFailed(false);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => void refresh(), []);

  async function onRemove(task: Task) {
    setRemoving(task.id);
    setMessage(undefined);
    try {
      await remove(task.id);
      setTasks((all) => all?.filter((t) => t.id !== task.id));
      setMessage({ tone: "success", text: `“${task.title}” was removed.` });
    } catch {
      setMessage({ tone: "danger", text: `“${task.title}” wasn't removed. Try again.` });
    } finally {
      setRemoving(undefined);
    }
  }

  const shown = tasks?.filter((t) => show === "all" || t.done === (show === "done"));
  const isLoadingFirst = loading && !failed;
  return (
    <Stack as="main" center maxWidth="lg" padding={{ base: 4, md: 8 }} gap="section">
      {/* No gap while there is no message. */}
      <Stack gap={isLoadingFirst || message?.tone === "success" ? "section" : 0}>
        <Heading level={1}>Tasks</Heading>
        {/* Always on the page: screen readers only notice changes inside something that was already there. */}
        <Box role="status">
          {isLoadingFirst && <Text color="muted">Loading tasks…</Text>}
          {message?.tone === "success" && (
            <Alert tone="success" role="none">
              {message.text}
            </Alert>
          )}
        </Box>
      </Stack>
      {message?.tone === "danger" && <Alert tone="danger">{message.text}</Alert>}
      {failed && (
        <Alert
          tone="danger"
          title="We couldn't load your tasks"
          actions={
            <Button appearance="secondary" size="sm" isPending={loading} onPress={refresh}>
              Try again
            </Button>
          }
        >
          Check your connection, then try again.
        </Alert>
      )}
      {tasks && shown && (
        <>
          <Grid columns={2}>
            <Card padding={5} gap="title">
              <Text size="label" color="muted">
                Total
              </Text>
              <Text size="headline" weight="bold">
                {tasks.length}
              </Text>
            </Card>
            <Card padding={5} gap="title">
              <Text size="label" color="muted">
                Done
              </Text>
              <Text size="headline" weight="bold">
                {tasks.filter((t) => t.done).length}
              </Text>
            </Card>
          </Grid>
          <Stack direction="row">
            <Select
              label="Show"
              value={show}
              onChange={setShow}
              options={[
                { value: "all", label: "All tasks" },
                { value: "open", label: "Open" },
                { value: "done", label: "Done" },
              ]}
            />
          </Stack>
          {shown.length > 0 ? (
            <Card>
              <Stack as="ul" dividers>
                {shown.map((task) => (
                  <Stack as="li" key={task.id} direction="row" align="baseline" justify="between">
                    <Text>{task.title}</Text>
                    <Button appearance="danger" size="sm" aria-label={`Remove ${task.title}`} isPending={removing === task.id} onPress={() => onRemove(task)}>
                      Remove
                    </Button>
                  </Stack>
                ))}
              </Stack>
            </Card>
          ) : (
            <Text color="muted">{tasks.length > 0 ? "No tasks match this filter." : "There are no tasks yet."}</Text>
          )}
        </>
      )}
    </Stack>
  );
}
