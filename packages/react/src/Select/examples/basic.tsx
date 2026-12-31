/** In a form, starting on one option. */
import { Select } from "@parfait-ui/react";

export function RoleSelect() {
  return (
    <Select
      label="Role"
      name="role"
      defaultValue="viewer"
      description="Editors can change projects."
      options={[
        { value: "viewer", label: "Viewer" },
        { value: "editor", label: "Editor" },
        { value: "admin", label: "Admin" },
      ]}
    />
  );
}
