// No "use client" here: a server component can only read `Popover.Trigger` if this file runs there too.
import { PopoverRoot, PopoverTrigger } from "./PopoverParts.js";

export const Popover = Object.assign(PopoverRoot, { Trigger: PopoverTrigger });
