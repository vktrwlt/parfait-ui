// No "use client" here: a server component can only read `Menu.Item` if this file runs there too.
import { MenuGroup, MenuItem, MenuRoot, MenuSeparator, MenuSubmenu, MenuTrigger } from "./MenuParts.js";

export const Menu = Object.assign(MenuRoot, {
  Trigger: MenuTrigger,
  Item: MenuItem,
  Group: MenuGroup,
  Submenu: MenuSubmenu,
  Separator: MenuSeparator,
});
