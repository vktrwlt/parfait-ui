/** A file, with line numbers and one line pointed out. */
import { CodeBlock } from "@parfait-ui/react";

const code = `import { Button } from "@parfait-ui/react";

export function Save() {
  return <Button>Save</Button>;
}`;

export function SaveCode() {
  return <CodeBlock title="save.tsx" code={code} hasLineNumbers highlightedLines={[4]} />;
}
