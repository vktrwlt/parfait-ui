// No "use client" here: a server component can only read `Menubar.Menu` if this file runs there too.
import { MenubarMenu, MenubarRoot } from "./MenubarParts.js";

export const Menubar = Object.assign(MenubarRoot, { Menu: MenubarMenu });
