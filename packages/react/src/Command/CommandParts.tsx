"use client";

import {
  command,
  commandList,
  commandOverlay,
  commandPanel,
  commandSearch,
  dialogOverlay,
  dialogPanel,
  fieldBare,
  fieldLeadingIcon,
  popupEmpty,
  popupList,
} from "@parfait-ui/styles";
import { useContext, useEffect, useRef, useState, type FormEvent, type ReactElement, type ReactNode } from "react";
import { Autocomplete, Dialog, Input, Menu, Modal, ModalOverlay, OverlayTriggerStateContext, SearchField, useFilter } from "react-aria-components";
import { IconSearch } from "@parfait-ui/icons";
import { withTrigger } from "../Dialog/DialogParts.js";
import { renderItems, type MenuAction, type MenuActionGroup } from "../Menu/MenuParts.js";
import { join, useCopiedTheme, type TestId } from "../shared.js";

/** One command. `textValue` replaces what it is found by, so repeat its name there: "New project create add". */
export interface CommandAction extends Omit<MenuAction, "items"> {}

/** Commands that belong together. */
export interface CommandActionGroup extends Omit<MenuActionGroup, "items"> {
  /** The actions in this group. */
  items: CommandAction[];
}

export interface CommandProps extends TestId {
  /** Names the list for screen readers, such as "Commands". */
  "aria-label": string;
  /** @default "Search" */
  placeholder?: string;
  /** Shown when nothing matches. @default "No matches" */
  emptyMessage?: ReactNode;
  /** The commands, on their own or in groups. Give one a `textValue` to match other words too. */
  items?: (CommandAction | CommandActionGroup)[];
  /** The parts of `Command`, placed by hand. Only for what `items` can't do. */
  children?: ReactNode;
  className?: string;
}

/**
 * Typing highlights the first match, so Enter runs it. React Aria only does that when the first match or how many there
 * are changes, not when all of them match, or when a letter was deleted and typed again. This does it then too.
 */
function useFirstMatch() {
  const list = useRef<HTMLDivElement>(null);
  const [text, setText] = useState("");
  const isTyped = useRef(false);
  // One render later, so React Aria had its turn.
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    if (isTyped.current) setTurn((now) => now + 1);
    isTyped.current = false;
  }, [text]);
  useEffect(() => {
    if (!turn || list.current?.querySelector("[data-focused]")) return;
    // With nothing highlighted, the down arrow goes to the first one.
    list.current?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }));
  }, [turn]);
  /** Not for deleting or pasting: a screen reader reads what is left then, and a highlight would cut it short. */
  const onInput = ({ nativeEvent }: FormEvent) => {
    isTyped.current = ["insertText", "insertCompositionText", "insertFromComposition"].includes((nativeEvent as InputEvent).inputType);
  };
  return { list, setText, onInput };
}

/** A list of actions to search by typing. Usually opened over the page, with `Command.Dialog`. To pick a value in a form, use `ComboBox`. */
export function CommandRoot({
  "aria-label": label,
  placeholder = "Search",
  emptyMessage = "No matches",
  items,
  children,
  className,
  "data-testid": testId,
}: CommandProps) {
  const { contains } = useFilter({ sensitivity: "base" });
  const overlay = useContext(OverlayTriggerStateContext);
  const { list, setText, onInput } = useFirstMatch();
  return (
    <div data-slot="command" data-testid={testId} className={join(command, className)}>
      <Autocomplete filter={contains} onInputChange={setText}>
        <SearchField aria-label={placeholder} autoFocus={!!overlay} className={commandSearch}>
          <IconSearch className={fieldLeadingIcon} />
          <Input placeholder={placeholder} onInput={onInput} className={fieldBare} />
        </SearchField>
        <Menu
          ref={list}
          aria-label={label}
          className={`${popupList} ${commandList}`}
          // In a dialog, running one closes it.
          onAction={() => overlay?.close()}
          renderEmptyState={() => <div className={popupEmpty}>{emptyMessage}</div>}
        >
          {children ?? renderItems(items)}
        </Menu>
      </Autocomplete>
    </div>
  );
}

export interface CommandDialogProps extends CommandProps {
  /** A `Button` that opens it too. */
  trigger?: ReactElement;
  /** Whether it is open, when you control it yourself. Use with `onOpenChange`. */
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  /** A letter that opens it together with Ctrl, or Cmd on a Mac, such as "k". */
  shortcut?: string;
}

/** The list over the page. Running a command closes it. Offer a button too: nobody can see a shortcut. */
export function CommandDialog({ trigger, isOpen, onOpenChange, shortcut, ...props }: CommandDialogProps) {
  const [own, setOwn] = useState(false);
  const { marker, overlay } = useCopiedTheme<HTMLDivElement>();
  const open = isOpen ?? own;
  const change = (next: boolean) => {
    setOwn(next);
    onOpenChange?.(next);
  };
  useEffect(() => {
    if (!shortcut) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== shortcut.toLowerCase() || !(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey) return;
      event.preventDefault();
      // A held key sends this again and again.
      if (!event.repeat) change(!open);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  });
  return withTrigger(trigger, { isOpen: open, onOpenChange: change }, (state) => (
    <>
      <span ref={marker} hidden />
      <ModalOverlay ref={overlay} data-slot="command-overlay" {...state} isDismissable className={`${dialogOverlay} ${commandOverlay}`}>
        <Modal data-slot="command-panel" className={`${dialogPanel({ size: "md" })} ${commandPanel}`}>
          <Dialog aria-label={props["aria-label"]} className={command}>
            <CommandRoot {...props} />
          </Dialog>
        </Modal>
      </ModalOverlay>
    </>
  ));
}
