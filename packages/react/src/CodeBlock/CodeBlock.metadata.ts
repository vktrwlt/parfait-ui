import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["code or commands to copy", "what a program printed, such as a log", "what changed between two versions"],
    antiPatterns: [
      {
        scenario: "A code block for one word in a sentence",
        reason: "It breaks the sentence in two",
        alternative: "Use `<code>` inside `Text`",
      },
      {
        scenario: "A `$` before a command",
        reason: "It is copied too, and the command fails",
        alternative: 'Leave it out, and say "Terminal" in the `title`',
      },
    ],
  },
  examples: {
    Content: {
      File: { shows: 'tone="neutral"', when: "Use it when people read or copy part of a file. Point lines out with `highlightedLines`." },
      Command: "Use it for one line to copy into a terminal.",
      Diff: "Use it to show what changed.",
      Output: { shows: 'tone="danger"', when: "Use it to show what a program printed when it failed." },
    },
    Overflow: {
      LongLines: "Use it when lines are long and must stay whole, as in code. It scrolls sideways.",
      Wrapped: "Use it when lines are long and are text to read, such as a log.",
    },
  },
  variants: {
    tone: {
      neutral: "Code, and output that is fine",
      danger: "The output of something that failed",
    },
  },
  composition: {
    slots: {
      title: ["the name of a file"],
    },
    partners: ["Text", "Disclosure"],
  },
  behavior: ["The button copies `code` as it is, without line numbers.", "Long lines scroll sideways, unless `isWrapped`."],
  accessibility: {
    keyboard: {
      Tab: "Reaches the copy button, and the code when it scrolls",
      "Arrow Left, Arrow Right": "Scrolls long lines",
    },
    notes: ['Say what it is in `aria-label` when there are several: "Install command".'],
  },
  related: {
    Kbd: "a key to press",
    Text: "a word of code in a sentence, in `<code>`",
  },
  aiHints: {
    keywords: ["snippet", "terminal", "log", "copy", "command line", "diff"],
    aliases: ["Code", "Pre", "Snippet", "Syntax highlighter"],
  },
} satisfies ComponentMetadata;
