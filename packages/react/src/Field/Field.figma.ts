// url=<FIELD>
// source=packages/react/src/Field/FieldParts.tsx
// component=Field
import figma from "figma";

const instance = figma.selectedInstance;
const text = (name: string) => ` ${name}="${instance.getString(name)}"`;
const state = instance.getEnum("state", {
  rest: "",
  hovered: "",
  focused: "",
  invalid: ` isInvalid${text("errorMessage")}`,
  readOnly: " isReadOnly",
  disabled: " isDisabled",
});
const value = instance.getEnum("hasValue", { true: ` defaultValue="${instance.getString("value")}"`, false: "" });
const isRequired = instance.getBoolean("isRequired", { true: " isRequired", false: "" });
const description = instance.getBoolean("hasDescription", { true: text("description"), false: "" });
const icon = instance.getBoolean("hasStart") ? instance.getInstanceSwap("start") : null;
const start = icon && icon.type === "INSTANCE" ? icon.executeTemplate().example : null;

export default {
  example: figma.code`<Field${text("label")}${text("placeholder")}${value}${description}${isRequired}${state}${start ? figma.code` start={${start}}` : ""} />`,
  imports: ['import { Field } from "@parfait-ui/react"'],
  id: "field",
  metadata: { nestable: true },
};
