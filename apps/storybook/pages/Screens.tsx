import { Table, Text } from "@parfait-ui/react";
import data from "../../../packages/react/docs/code.json";
import type { Data } from "../../../packages/mcp/src/types";
import { Words } from "./words";

const phone = { name: "base", value: "any width", purpose: "Phones, and everything wider until you say otherwise." };

/** The widths where a layout can change, from the token files. */
export function Screens() {
  return (
    <Table
      aria-label="Screen widths"
      rows={[phone, ...(data as unknown as Data).tokens.screen!]}
      getKey={(t) => t.name}
      columns={[
        { id: "name", title: "Name", value: (t) => t.name, cell: (t) => <code>{t.name}</code>, isRowHeader: true },
        { id: "from", title: "From", value: (t) => t.value },
        {
          id: "for",
          title: "For",
          value: (t) => t.purpose,
          cell: (t) => (
            <Text>
              <Words>{t.purpose!}</Words>
            </Text>
          ),
        },
      ]}
    />
  );
}
