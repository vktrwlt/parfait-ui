/** Controlled, with your own error message. */
import { Field } from "@parfait-ui/react";
import { useState } from "react";

export function UsernameField() {
  const [name, setName] = useState("");
  const tooShort = name.length > 0 && name.length < 3;
  return <Field label="Username" value={name} onChange={setName} isInvalid={tooShort} errorMessage="Use at least 3 characters." />;
}
