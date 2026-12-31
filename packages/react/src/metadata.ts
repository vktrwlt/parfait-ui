/**
 * What code can't say about a component: when to use it, what goes wrong, and what to use instead.
 * Each component has one, in `<Name>.metadata.ts` beside it. `pnpm build` adds what the code does say
 * (parts, props, defaults, states and examples), and makes the Storybook pages and the agents' docs from both.
 */
export interface ComponentMetadata {
  usage: {
    /** When to use it. Each finishes "Use it for…", as something a person wants to do. */
    useCases: string[];
    /** What goes wrong. Specific enough to check: never "don't overuse it". */
    antiPatterns: AntiPattern[];
  };
  /**
   * What the docs page shows under "Usage", in this order. First by what differs between them ("Appearance", "Size",
   * "State"), each with a header, then a story each, with its own. `Ghost` is the story `Ghost` in `Button.doc.stories.tsx`, and
   * "Appearance" one in the sidebar that shows its stories together. Every main choice and state has one. The text starts with "Use it when", "for" or "to", so it also makes sense in a search result.
   */
  examples: Record<string, Record<string, string | Example>>;
  /** What each choice of a prop is for, by prop name: `appearance`, or `Item.tone` for a part. Lists every choice. */
  variants?: Record<string, Record<string, string>>;
  composition?: {
    /** What goes in each prop that takes content. The build fills in `label`, `title`, `description`, `errorMessage`, `icon` and `trigger`. */
    slots?: Record<string, string[]>;
    /** Components that must not go straight in it or deeper, and why. "anything to press" is every button, link and input. The build checks the examples and stories. */
    never?: Record<string, string>;
    /** Its parts, in place, as short JSX. Shows every part. Only for components that have parts. */
    anatomy?: string;
    /** With an anatomy: what needs the parts, because the props can't do it. Finishes "Place the parts by hand only for…". */
    lastResort?: string;
    /** Components it is often next to, inside or around. */
    partners?: string[];
  };
  /** What it does by itself, such as closing, waiting or fitting a small screen. */
  behavior?: string[];
  /** How to write the words in it. */
  content?: string[];
  accessibility: {
    /** Its pattern in the W3C's ARIA Authoring Practices Guide, when it has one: `dialog-modal` is w3.org/WAI/ARIA/apg/patterns/dialog-modal/. */
    pattern?: Pattern;
    /** What each key does, by key. */
    keyboard?: Record<string, string>;
    /** What it does for screen readers, and what is left for you to do. */
    notes: string[];
  };
  /** Components that are easily mixed up with it, and when to use those instead. */
  related: Record<string, string>;
  aiHints: {
    /** Other words for the need, as someone would ask for it. For search. */
    keywords: string[];
    /** Synonyms: the other names people know it by, and React Aria's. They show on its docs page. Asking for one of these finds this component. No two components share one. */
    aliases: string[];
  };
}

export type Pattern =
  | "alert"
  | "breadcrumb"
  | "button"
  | "carousel"
  | "checkbox"
  | "combobox"
  | "dialog-modal"
  | "disclosure"
  | "grid"
  | "landmarks"
  | "link"
  | "listbox"
  | "menu-button"
  | "menubar"
  | "meter"
  | "radio"
  | "slider"
  | "switch"
  | "table"
  | "tabs"
  | "toolbar"
  | "tooltip"
  | "windowsplitter";

export interface Example {
  when: string;
  /** The choice it shows, such as `tone="info"`, or a prop when it shows every choice of it. All of `variants` must be shown. */
  shows: string;
}

export interface AntiPattern {
  /** What someone does. */
  scenario: string;
  /** What goes wrong because of it. */
  reason: string;
  /** What to do instead. */
  alternative: string;
}
