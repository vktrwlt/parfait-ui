import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["a page or card that is loading, when you know what it will look like"],
    antiPatterns: [
      {
        scenario: "A skeleton in a different shape from what comes",
        reason: "The page jumps when it arrives",
        alternative: "Use the same `Stack`, `Card` and sizes, with skeletons in place of the content",
      },
      {
        scenario: "A skeleton for a wait after pressing a button",
        reason: "The page seems to disappear",
        alternative: "Use `isPending` on the `Button`",
      },
    ],
  },
  examples: {
    Shape: {
      Text: { shows: 'shape="text"', when: "Use it when a text is loading. Draw about as many `lines` as will come." },
      Control: { shows: 'shape="control"', when: "Use it when a button or an input is loading." },
      Circle: { shows: 'shape="circle"', when: "Use it when an `Avatar` is loading." },
      Picture: { shows: 'shape="image"', when: "Use it when a picture is loading." },
    },
    Content: {
      WholeCard: "Use it when the shape of what comes is known. Name the area once, for screen readers.",
    },
  },
  variants: {
    shape: {
      text: "Lines of text. Set how many with `lines`",
      control: "A button or input",
      circle: "An `Avatar`",
      image: "A picture",
    },
  },
  composition: {
    partners: ["Card", "Stack", "Item"],
  },
  accessibility: {
    notes: ['Screen readers skip it. Put `role="status"` and an `aria-label` that says what is loading on the section around it.'],
  },
  related: {
    Spinner: "a wait where the layout isn't known",
    ProgressBar: "a long task",
  },
  aiHints: {
    keywords: ["loading page", "placeholder", "shimmer", "content loading"],
    aliases: ["Placeholder", "Shimmer", "Content loader"],
  },
} satisfies ComponentMetadata;
