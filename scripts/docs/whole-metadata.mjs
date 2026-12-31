// What a component's metadata leaves out because it is always the same, for the build and Storybook's pages.

/** The same everywhere, so no metadata has to say it. */
export const usualSlots = {
  label: ["text"],
  title: ["text"],
  legend: ["text"],
  description: ["text", "`Link`"],
  errorMessage: ["text"],
  emptyMessage: ["text"],
  icon: ["an icon"],
  trigger: ["`Button`"],
};

/** The props that take something to show. */
export const holding = (props) =>
  Object.keys(props).filter((name) => (props[name].type.includes("ReactNode") && !props[name].type.includes("=> ")) || name === "trigger");

/** `metadata` with each example in one form, and every slot. `props` are those of the component itself. */
export function wholeMetadata(metadata, props) {
  const { slots = {}, never = {}, ...rest } = metadata.composition ?? {};
  return {
    ...metadata,
    examples: Object.fromEntries(
      Object.entries(metadata.examples).map(([group, all]) => [
        group,
        Object.fromEntries(Object.entries(all).map(([story, e]) => [story, typeof e === "string" ? { when: e } : e])),
      ]),
    ),
    composition: {
      ...rest,
      slots: {
        ...Object.fromEntries(
          holding(props)
            .filter((name) => usualSlots[name])
            .map((name) => [name, usualSlots[name]]),
        ),
        ...slots,
      },
      ...(Object.keys(never).length && { never }),
    },
  };
}
