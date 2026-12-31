/** Any of a few. Each checkbox needs a `value`. */
import { CheckboxGroup } from "@parfait-ui/react";

export function NotifyBy({ isRequired }: { isRequired?: boolean }) {
  return (
    <CheckboxGroup
      label="Tell me by"
      name="notify"
      defaultValue={isRequired ? [] : ["email"]}
      isRequired={isRequired}
      options={[
        { value: "email", label: "Email" },
        { value: "sms", label: "Text message", description: "Your phone company may charge for these." },
        { value: "phone", label: "Phone" },
      ]}
    />
  );
}
