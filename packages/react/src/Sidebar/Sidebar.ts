// No "use client" here: a server component can only read `Sidebar.Layout` if this file runs there too.
import { SidebarRoot, SidebarLayout, SidebarGroup, SidebarItem, SidebarToggle } from "./SidebarParts.js";

export const Sidebar = Object.assign(SidebarRoot, { Layout: SidebarLayout, Group: SidebarGroup, Item: SidebarItem, Toggle: SidebarToggle });
