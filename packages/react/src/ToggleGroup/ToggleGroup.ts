// No "use client" here: a server component can only read `ToggleGroup.Item` if this file runs there too.
import { ToggleGroupItem, ToggleGroupRoot } from "./ToggleGroupParts.js";

export const ToggleGroup = Object.assign(ToggleGroupRoot, { Item: ToggleGroupItem });
