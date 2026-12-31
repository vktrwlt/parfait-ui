/** In a form, with groups. Each pick is sent under the same name. */
import { MultiSelect } from "@parfait-ui/react";

export function TeamsSelect({ isRequired, defaultValue }: { isRequired?: boolean; defaultValue?: string[] }) {
  return (
    <MultiSelect
      label="Teams"
      name="teams"
      isRequired={isRequired}
      defaultValue={defaultValue}
      description="They can all open this project."
      options={[
        {
          title: "Product",
          options: [
            { value: "design", label: "Design" },
            { value: "engineering", label: "Engineering" },
          ],
        },
        {
          title: "Business",
          options: [
            { value: "finance", label: "Finance" },
            { value: "sales", label: "Sales" },
          ],
        },
      ]}
    />
  );
}
