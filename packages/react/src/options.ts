import type { ReactNode } from "react";

/** One thing to pick. */
export interface Option {
  /** What the form sends, and what `onChange` receives. */
  value: string;
  /** Its text. */
  label: string;
  isDisabled?: boolean;
}

/** Options that belong together, under a name. */
export interface OptionGroup {
  /** Shown above its options. */
  title: string;
  /** What can be picked in this group. */
  options: Option[];
}

/** One thing to pick, always in sight, so there is room to explain it. */
export interface ChoiceOption extends Option {
  /** Explains it, under its label. */
  description?: ReactNode;
}

/** What every input takes, so that nobody has to put its parts together. */
export interface FieldText {
  /** Its name, shown above it. A star marks it when it is required. Without one, give an `aria-label`. */
  label?: ReactNode;
  /** Help text, read out after the label. */
  description?: ReactNode;
  /** Shown while the value is invalid. Leave it out for a message that fits by itself, such as for `isRequired`. */
  errorMessage?: ReactNode;
}
