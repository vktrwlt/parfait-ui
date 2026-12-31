// No "use client" here: a server component can only read `Tooltip.Trigger` if this file runs there too.
import { TooltipRoot, TooltipTrigger } from "./TooltipParts.js";

export const Tooltip = Object.assign(TooltipRoot, { Trigger: TooltipTrigger });
