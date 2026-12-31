/** What changed: lines that start with + and -. */
import { CodeBlock } from "@parfait-ui/react";

export function ChangeCode() {
  return (
    <CodeBlock
      isDiff
      title="save.tsx"
      code={` export function Save() {
-  return <button>Save</button>;
+  return <Button>Save</Button>;
 }`}
    />
  );
}
