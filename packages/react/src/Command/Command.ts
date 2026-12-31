// No "use client" here: a server component can only read `Command.Item` if this file runs there too.
import { CommandDialog, CommandRoot } from "./CommandParts.js";
import { MenuGroup, MenuItem } from "../Menu/MenuParts.js";

export const Command = Object.assign(CommandRoot, { Dialog: CommandDialog, Group: MenuGroup, Item: MenuItem });
