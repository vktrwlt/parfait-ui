// What a prop is for when it means the same everywhere, so it is written once and not in each component.
// A comment in the code wins. generate-docs.mjs stops when a prop has neither.

/** By name. */
const byName = {
  className: "For your own scripts. Not for restyling.",
  "aria-label": "Names it for screen readers.",
  isOpen: "Whether it is open, when you control it yourself. Use with `onOpenChange`.",
  defaultOpen: "Whether it is open at first.",
  onOpenChange: "Called with `true` when it opens and `false` when it closes.",
  isDisabled: "Can't be used for now.",
  isRequired: "Must be filled in before the form can be sent.",
  placeholder: "A short hint, shown while it is empty. It disappears on typing, so it never replaces the label.",
  autoComplete: 'What the browser may fill in, such as "email" or "street-address".',
  shadow: "Lifts it off the page. Most things don't need one.",
  size: "How big it is.",
  align: "Which side its text lines up with.",
  weight: "How heavy the letters are.",
  direction: "Which way its children go.",
  href: "Where it leads.",
  minValue: "What counts as empty.",
  maxValue: "What counts as full.",
};

/** What a component or part holds. By its full name, or by the end of it, such as "Label" for `Field.Label`. */
const children = {
  Alert: "The message.",
  Badge: "A word or two.",
  Box: "What it holds.",
  Button: "What it does, in a few words.",
  Card: "What it holds.",
  Fieldset: "The fields.",
  Grid: "What it puts in columns.",
  Heading: "Its text.",
  Kbd: "The key.",
  Link: "Its text.",
  Provider: "The app, or the section it is for.",
  ScrollArea: "What scrolls.",
  Stack: "What it puts in a column or row.",
  Switch: "Its label.",
  Text: "The text.",
  ToggleButton: "Its words or icon.",
  "Breadcrumbs.Item": "The page's name.",
  "Carousel.Item": "What the slide shows.",
  "Command.Item": "What it does, in a few words.",
  "Menu.Item": "What it does, in a few words.",
  "Dialog.Trigger": "The `Button`, then the `Dialog`.",
  "Drawer.Trigger": "The `Button`, then the `Drawer`.",
  "Menu.Trigger": "The `Button`, then the `Menu`.",
  "Popover.Trigger": "The `Button`, then the `Popover`.",
  "Table.Header": "The `Table.Column`s.",
  "Table.Body": "The `Table.Row`s.",
  "Table.Row": "The `Table.Cell`s.",
  "Table.Column": "The column's title.",
  "Table.Cell": "What the cell shows.",
  Label: "The label's text.",
  Description: "The help text.",
  Error: "What is wrong, and how to fix it.",
  Title: "The title's text.",
  Body: "What it says or asks for.",
  Footer: "The buttons.",
  Actions: "The buttons.",
  Option: "The option's text.",
  Group: "The items in it.",
  Panel: "What it shows when open.",
  Tab: "The tab's name.",
  Item: "The page's name.",
};

export const usual = (part, prop) => (prop === "children" ? (children[part] ?? children[part.split(".").pop()]) : byName[prop]);

/**
 * Whether an on/off prop without a `@default` is simply off. Not when leaving it out means something else than `false`:
 * the component keeps track itself (`isOpen`), or React Aria decides (`shouldFocusWrap`, `isEntering`).
 */
export const isOff = (name, prop) =>
  prop.type === "boolean" && !prop.required && prop.default === undefined && !/^(isOpen|isSelected|isExpanded|isEntering|should[A-Z].*)$/.test(name);
