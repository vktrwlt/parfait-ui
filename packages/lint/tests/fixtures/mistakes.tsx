// Deliberate mistakes, to check the rules also catch them in TypeScript through oxlint.
import { Button as Btn, Field } from "@parfait-ui/react";

type Props = { label: string };

export function Mistakes({ label }: Props) {
  const on = label.length > (3 as number);
  return (
    <div style={{ background: on ? "#7046dc" : "white" }}>
      <button onClick={() => {}}>{label}</button>
      <input type="email" />
      <Btn style={{ backgroundColor: "var(--parfait-bg-danger)", marginTop: 8 }}>Delete</Btn>
      <Field.Input style={{ padding: 20 }} />
    </div>
  );
}
