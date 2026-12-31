import type { Brand } from "@parfait-ui/react";
import facts from "virtual:facts";

/** The name people read. Change it here and in index.html. */
export const name = "Parfait UI";

const emoji: Record<string, string> = { grape: "🍇", kiwi: "🥝", blueberry: "🫐" };
/** The brands, by the taste of their color. */
export const flavors = Object.entries(facts.brands).map(([value, { title }]) => ({ value: value as Brand, label: title, emoji: emoji[value] ?? "" }));
