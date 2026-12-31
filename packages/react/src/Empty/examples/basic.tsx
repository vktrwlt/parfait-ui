/** Nothing here yet, and what to do about it. */
import { IconFolder } from "@parfait-ui/icons";
import { Button, Card, Empty } from "@parfait-ui/react";

export function NoProjects(props: { onCreate: () => void }) {
  return (
    <Card>
      <Empty
        icon={<IconFolder />}
        title="No projects yet"
        actions={
          <>
            <Button onPress={props.onCreate}>New project</Button>
            <Button appearance="secondary">Import</Button>
          </>
        }
      >
        Projects keep files, people and dates in one place.
      </Empty>
    </Card>
  );
}
