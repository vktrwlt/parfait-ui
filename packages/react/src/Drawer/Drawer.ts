// No "use client" here: a server component can only read `Drawer.Trigger` if this file runs there too.
import { DialogBody, DialogFooter, DialogTitle, DialogTrigger } from "../Dialog/DialogParts.js";
import { DrawerRoot } from "./DrawerParts.js";

export const Drawer = Object.assign(DrawerRoot, { Trigger: DialogTrigger, Title: DialogTitle, Body: DialogBody, Footer: DialogFooter });
