import { centeredText } from "@parfait-ui/styles";
import { Children, type ReactNode } from "react";

/**
 * Joins neighbouring text into one centered piece, so only icons and other elements get a gap. Works in a server
 * component too.
 */
export function groupText(content: ReactNode) {
  const groups: ReactNode[] = [];
  let text = "";
  const flush = () => {
    if (text.trim())
      groups.push(
        <span key={`text-${groups.length}`} className={centeredText}>
          {text}
        </span>,
      );
    text = "";
  };
  for (const child of Children.toArray(content)) {
    if (typeof child === "string" || typeof child === "number") text += child;
    else {
      flush();
      groups.push(child);
    }
  }
  flush();
  return groups;
}
