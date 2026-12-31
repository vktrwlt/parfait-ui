import { CodeBlock } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./CodeBlock.doc.stories";

const meta = {
  title: "Text/CodeBlock",
  component: CodeBlock,
  parameters: { layout: "padded" },
} satisfies Meta<typeof CodeBlock>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("CodeBlock", {
  args: {
    title: "save.tsx",
    code: 'import { Button } from "@parfait-ui/react";\n\nexport function Save() {\n-  return <button>Save</button>;\n+  return <Button>Save</Button>;\n}',
    highlightedLines: [1],
  },
  tries: { "aria-label": "make the window narrow. Once the code scrolls, this names it for screen readers." },
  render: ({ code = "", ...props }) => <CodeBlock code={code} {...props} />,
});

export const Content = grouped(doc, "CodeBlock", "Content");
export const Overflow = grouped(doc, "CodeBlock", "Overflow");
