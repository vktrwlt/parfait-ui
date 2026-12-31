// No "use client" here: a server component can only read `NavigationMenu.Link` if this file runs there too.
import { NavigationMenuRoot, NavigationMenuLink, NavigationMenuMenu } from "./NavigationMenuParts.js";

export const NavigationMenu = Object.assign(NavigationMenuRoot, { Link: NavigationMenuLink, Menu: NavigationMenuMenu });
