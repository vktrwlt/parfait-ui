import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["more actions than fit, behind one button", "the actions on a table row"],
    antiPatterns: [
      {
        scenario: "A menu that holds one action",
        reason: "It takes two presses instead of one",
        alternative: "Show the `Button`",
      },
      {
        scenario: "A menu that picks a value for a form",
        reason: "The button doesn't show what is picked",
        alternative: "Use `Select`",
      },
      {
        scenario: "The main action hidden in a menu",
        reason: "People don't find it",
        alternative: "Keep it outside, as a `Button`",
      },
      {
        scenario: "An arrow drawn beside the words of its button",
        reason: "The button has one by itself, so there are two",
        alternative: "Leave the arrow out",
      },
    ],
  },
  examples: {
    Tone: {
      Actions: {
        shows: "Item.tone",
        when: "Use it when one thing has several actions, and there is no room to show them all. The one that deletes comes last.",
      },
      DangerSubmenu: { shows: "Submenu.tone", when: "Use it when there is more than one way to delete, such as now or later." },
    },
    Selection: {
      PickOne: { shows: 'Group.selectionMode="single"', when: "Use it when one choice stays picked, such as a sort order." },
      PickSeveral: { shows: 'Group.selectionMode="multiple"', when: "Use it when any number stay picked, and the menu stays open." },
    },
    Content: {
      Shortcuts: "Use it when some actions have keys. The menu teaches them.",
      Submenu: "Use it when a few actions share one idea. One level only: deeper is hard to steer through.",
      Groups: "Use it when the menu does all of it at once: picks, shortcuts and a submenu.",
    },
    Trigger: {
      ThreeDots: "Use it when the same menu is there many times, such as on each row of a list. The dots already say that there is more.",
    },
    State: {
      DisabledItem: "Use it when an action exists but can't be used now. Keep it in its place, so people learn where it is.",
    },
  },
  variants: {
    "Item.tone": {
      neutral: "Most actions",
      danger: 'Deletes or removes something. Put it last, after a "separator"',
    },
    "Submenu.tone": {
      neutral: "Most submenus",
      danger: "Everything in it deletes or removes something",
    },
    "Group.selectionMode": {
      single: "One stays picked, such as a sort order",
      multiple: "Any number stay picked, such as columns to show",
    },
  },
  composition: {
    slots: {
      trigger: ["`Button`"],
    },
    never: {
      Field: "In a menu, typing jumps between its actions",
    },
    anatomy: `<Menu.Trigger>
  <Button />
  <Menu>
    <Menu.Item />
    <Menu.Separator />
    <Menu.Group>
      <Menu.Item />
    </Menu.Group>
    <Menu.Submenu>
      <Menu.Item />
    </Menu.Submenu>
  </Menu>
</Menu.Trigger>`,
    lastResort: "an item with something after its text, such as a `Badge`",
    partners: ["Button", "ButtonGroup", "Table", "ContextMenu"],
  },
  behavior: [
    "Closes after an action. Picking in a group with several choices keeps it open.",
    "Its button ends in a down arrow. One with only an icon or three dots has none, and one with nothing in it shows just the arrow.",
  ],
  content: ['Start with a verb: "Rename", "Move to…".', 'End with "…" when more questions follow.', "Put the most used first, and keep it under about ten."],
  accessibility: {
    pattern: "menu-button",
    keyboard: {
      "Enter, Space, Arrow Down": "Opens it",
      "Arrow Up, Arrow Down": "Moves through it",
      "Arrow Right, Arrow Left": "Opens and closes a submenu",
      Letters: "Jump to the item that starts with them",
      Escape: "Closes it, and focus returns to what opened it",
    },
    notes: ['A button without words needs an `aria-label` with the name of the thing: "Actions for Harbor".'],
  },
  related: {
    Select: "a value in a form",
    Popover: "anything other than a list of actions",
    Command: "so many actions that people search",
    ContextMenu: "the same menu on right-click",
  },
  aiHints: {
    keywords: ["actions", "more", "three dots", "overflow", "options button", "kebab"],
    aliases: ["Dropdown menu", "Action menu", "Overflow menu", "Action list"],
  },
} satisfies ComponentMetadata;
