/** What a program printed when it failed, with long lines continued. */
import { CodeBlock } from "@parfait-ui/react";

export function FailedOutput(props: { output: string }) {
  return <CodeBlock tone="danger" aria-label="Output" isWrapped code={props.output} />;
}
