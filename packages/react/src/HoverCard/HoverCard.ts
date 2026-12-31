// No "use client" here: a server component can only read `HoverCard.Trigger` if this file runs there too.
import { HoverCardRoot, HoverCardTrigger } from "./HoverCardParts.js";

export const HoverCard = Object.assign(HoverCardRoot, { Trigger: HoverCardTrigger });
