import { composeRenderProps } from "react-aria-components";

/** Adds our class to the caller's `className`, which may be a string or a function. */
export const withClass = <T>(own: string, className?: string | ((values: T) => string)) =>
  composeRenderProps(className as string, (extra) => [own, extra].filter(Boolean).join(" ")) as (values: T) => string;
