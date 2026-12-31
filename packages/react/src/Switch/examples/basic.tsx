/** A setting that takes effect right away. */
import { Switch } from "@parfait-ui/react";
import { useState } from "react";

export function EmailAlerts() {
  const [on, setOn] = useState(true);
  return (
    <Switch isSelected={on} onChange={setOn}>
      Email alerts
    </Switch>
  );
}
