// No "use client" here: a server component can only read `Disclosure.Title` if this file runs there too.
import { DisclosureGroup, DisclosurePanel, DisclosureRoot, DisclosureTitle } from "./DisclosureParts.js";

export const Disclosure = Object.assign(DisclosureRoot, { Title: DisclosureTitle, Panel: DisclosurePanel, Group: DisclosureGroup });
