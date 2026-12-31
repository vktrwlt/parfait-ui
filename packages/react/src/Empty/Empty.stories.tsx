import { Button, Empty } from "@parfait-ui/react";
import type { Meta } from "@storybook/react-vite";
import { icons, playground } from "../../../../apps/storybook/utils/playground";
import { grouped } from "../../../../apps/storybook/utils/grouped";
import * as doc from "./Empty.doc.stories";

const meta = {
  title: "Data display/Empty",
  component: Empty,
} satisfies Meta<typeof Empty>;

export default meta;

/** Every prop, with a control. */
export const Playground = playground("Empty", {
  args: { title: "No projects yet", children: "Projects keep files, people and dates in one place.", icon: "Folder", actions: "Button" },
  choices: {
    icon: icons,
    actions: {
      Button: <Button>New project</Button>,
      "Two buttons": (
        <>
          <Button>New project</Button>
          <Button appearance="secondary">Import</Button>
        </>
      ),
    },
  },
  render: ({ title, ...props }) => <Empty title={title} {...props} />,
});

export const Reason = grouped(doc, "Empty", "Reason");
