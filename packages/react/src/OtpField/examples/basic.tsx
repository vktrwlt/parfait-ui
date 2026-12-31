/** A code that sends itself once it is complete. */
import { OtpField } from "@parfait-ui/react";

export function CodeField(props: { onComplete?: (code: string) => void; error?: string; isDisabled?: boolean; defaultValue?: string }) {
  return (
    <OtpField
      label="Code"
      name="code"
      isRequired
      isDisabled={props.isDisabled}
      defaultValue={props.defaultValue}
      serverError={props.error}
      onComplete={props.onComplete}
      description="We sent it to your phone."
    />
  );
}
