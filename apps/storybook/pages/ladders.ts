/** What a pressable thing looks like at rest, under the pointer and pressed, by the token each step takes. */
export interface Steps {
  what: string;
  /** Components, by name. */
  where: string;
  /** Nothing where it has no fill. */
  rest: string;
  hovered: string;
  /** Nothing where pressing it does something else. */
  pressed: string;
}

export const fills: Steps[] = [
  {
    what: "No fill at rest",
    where: "`Button` that is `ghost`, `Item`, `Menu`, options, days, `Sidebar`",
    rest: "",
    hovered: "bg.ghostHovered",
    pressed: "bg.ghostPressed",
  },
  {
    what: "A quiet button",
    where: "`Button` that is `secondary`, `ToggleButton`",
    rest: "bg.control",
    hovered: "bg.controlHovered",
    pressed: "bg.controlPressed",
  },
  { what: "The main action", where: "`Button`", rest: "bg.primary", hovered: "bg.primaryHovered", pressed: "bg.primaryPressed" },
  { what: "Deletes", where: "`Button` that is `danger`", rest: "bg.danger", hovered: "bg.dangerHovered", pressed: "bg.dangerPressed" },
  { what: "Deletes, in a menu", where: "`Menu`, `ContextMenu`", rest: "", hovered: "bg.dangerSubtle", pressed: "bg.dangerSubtlePressed" },
  {
    what: "Picked, small",
    where: "`Checkbox`, `RadioGroup`, `Switch`, the picked day",
    rest: "bg.accent",
    hovered: "bg.accentHovered",
    pressed: "bg.accentPressed",
  },
  {
    what: "Picked, large",
    where: "`ToggleButton`, the page you are on in `Sidebar`, days in a range",
    rest: "bg.selected",
    hovered: "bg.selectedHovered",
    pressed: "bg.selectedPressed",
  },
  {
    what: "Picked, without color",
    where: "The page you are on in `NavigationMenu`",
    rest: "bg.neutral",
    hovered: "bg.neutralHovered",
    pressed: "bg.neutralPressed",
  },
  { what: "A row of a table", where: "`Table`, `DataTable`", rest: "", hovered: "table.bgRowHovered", pressed: "" },
  { what: "A ticked row", where: "`DataTable`", rest: "table.bgRowSelected", hovered: "table.bgRowSelectedHovered", pressed: "" },
];

export const words: Steps[] = [
  { what: "Quiet words", where: "`Tabs`, `Breadcrumbs`, a column title that sorts", rest: "fg.muted", hovered: "fg.default", pressed: "fg.accent" },
  { what: "Words", where: "`Disclosure`, the title of the sorted column", rest: "fg.default", hovered: "fg.accent", pressed: "fg.accentPressed" },
  { what: "Links, and picked words", where: "`Link`, the picked tab", rest: "fg.accent", hovered: "fg.accentHovered", pressed: "fg.accentPressed" },
];

export const edges: Steps[] = [
  { what: "Inputs", where: "`Field`, `Select`, `OtpField`", rest: "border.control", hovered: "border.controlHovered", pressed: "" },
  { what: "Inputs with an error", where: "The same", rest: "border.danger", hovered: "border.dangerHovered", pressed: "" },
];

export const ladders = { fills, words, edges };
