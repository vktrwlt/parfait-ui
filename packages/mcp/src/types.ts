/** What `pnpm build` writes to `data.json`. */
export interface Prop {
  type: string;
  description: string;
  default?: string;
  required?: boolean;
  /** Added by this design system, rather than inherited. */
  own?: boolean;
}
export interface Part {
  name: string;
  description: string;
  props: Record<string, Prop>;
  also: string[];
}
export interface Example {
  name: string;
  title: string;
  code: string;
}
/** The same shape as `packages/react/src/metadata.ts`. */
export interface Metadata {
  usage: { useCases: string[]; antiPatterns: { scenario: string; reason: string; alternative: string }[] };
  /** By story: when to use it, and the choice it shows, such as `tone="info"`, or `size` for all of them. */
  /** By what differs between them, then by name. */
  examples: Record<string, Record<string, { when: string; shows?: string }>>;
  variants?: Record<string, Record<string, string>>;
  composition: {
    /** What goes in each prop that takes content. */
    slots: Record<string, string[]>;
    /** Components that must not go in its children, and why. */
    never?: Record<string, string>;
    anatomy?: string;
    lastResort?: string;
    partners?: string[];
  };
  behavior?: string[];
  content?: string[];
  accessibility: { pattern?: string; keyboard?: Record<string, string>; notes: string[] };
  related: Record<string, string>;
  aiHints: { keywords: string[]; aliases: string[] };
}
export interface Component {
  name: string;
  parts: [Part, ...Part[]];
  /** The objects its props take, such as one option of a `Select`. */
  shapes: Part[];
  /** What it is for. */
  group: string;
  metadata: Metadata;
  examples: Example[];
}
export interface Token {
  name: string;
  /** `primitive`: raw steps. `semantic`: what it means, on any component. `component`: where one component differs. */
  tier: "primitive" | "semantic" | "component";
  /** What to use it for. */
  purpose?: string;
  value?: string;
  light?: string;
  dark?: string;
  /** Set when it follows the density. `value` is the normal one. */
  compact?: string;
  comfortable?: string;
}
/** Two colors that go together, as measured by the build. */
export interface Contrast {
  color: string;
  on: string;
  least: number;
  light: number;
  dark: number;
  for: string;
  components: string[];
}
export interface Decision {
  id: string;
  title: string;
  decision: string;
  why: string;
  tradeoffs: string[];
  alternatives: { option: string; whyNot: string }[];
  /** Empty when it is about all of them. */
  components: string[];
}
export interface Data {
  format: number;
  version: string;
  guide: string;
  components: Component[];
  patterns: Example[];
  tokens: Record<string, Token[]>;
  /** What a group is for. */
  tokenNotes?: Record<string, string>;
  contrast: Contrast[];
  decisions: Decision[];
}
