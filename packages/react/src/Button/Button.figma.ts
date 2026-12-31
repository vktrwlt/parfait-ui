// url=<BUTTON>
// source=packages/react/src/Button/Button.tsx
// component=Button
import figma from "figma";

const instance = figma.selectedInstance;
const appearance = instance.getEnum("appearance", { primary: "primary", secondary: "secondary", ghost: "ghost", danger: "danger" });
const size = instance.getEnum("size", { sm: "sm", md: "md", lg: "lg" });
// The pointer and the keyboard make the others, so they are nothing to write.
const state = instance.getEnum("state", { rest: "", hovered: "", pressed: "", focused: "", disabled: " isDisabled", pending: " isPending" });
const icon = instance.getBoolean("hasIcon") ? instance.getInstanceSwap("icon") : null;
const drawing = icon && icon.type === "INSTANCE" ? icon.executeTemplate().example : "";

export default {
  example: figma.code`<Button${appearance === "primary" ? "" : ` appearance="${appearance}"`}${size === "md" ? "" : ` size="${size}"`}${state}>${drawing}${instance.getString("children")}</Button>`,
  imports: ['import { Button } from "@parfait-ui/react"'],
  id: "button",
  metadata: { nestable: true },
};
