// No "use client" here: a server component can only read `Tabs.Tab` if this file runs there too.
import { TabsList, TabsPanel, TabsRoot, TabsTab } from "./TabsParts.js";

export const Tabs = Object.assign(TabsRoot, { List: TabsList, Tab: TabsTab, Panel: TabsPanel });
