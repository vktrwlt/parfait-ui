// No "use client" here: a server component can only read `Dialog.Title` if this file runs there too.
import { DialogBody, DialogFooter, DialogRoot, DialogTitle, DialogTrigger } from "./DialogParts.js";

export const Dialog = Object.assign(DialogRoot, {
  Trigger: DialogTrigger,
  Title: DialogTitle,
  Body: DialogBody,
  Footer: DialogFooter,
});
