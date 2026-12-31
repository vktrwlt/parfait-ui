// The shape of packages/react/docs/metadata/<name>.json. The build checks every file against it, and writes it
// beside them as schema.json, so other tools can too.
import { z } from "zod";

const text = z.string().min(1);
const texts = z.array(text);
const prop = z.strictObject({
  type: text,
  description: z.string(),
  default: z.string().optional(),
  required: z.boolean().optional(),
  own: z.boolean().optional().describe("Added by this design system, rather than inherited"),
});

export const schema = z.strictObject({
  $schema: z.literal("./schema.json"),
  component: z.strictObject({ name: text, category: text, description: text, import: text, status: z.enum(["stable", "deprecated"]) }),
  usage: z.strictObject({
    useCases: texts.min(1),
    antiPatterns: z.array(z.strictObject({ scenario: text, reason: text, alternative: text })).min(1),
    commonPatterns: z.array(z.strictObject({ name: text, description: text, composition: text })).min(1),
  }),
  examples: z
    .record(
      text,
      z.record(text, z.strictObject({ when: text, shows: text.optional().describe("The choice it shows"), story: text.describe("Its id in Storybook") })),
    )
    .describe("When to use each choice and state, by what differs between them"),
  variants: z.record(text, z.strictObject({ options: texts, default: text.optional(), purpose: z.record(text, text) })).optional(),
  composition: z.strictObject({
    slots: z.record(text, texts).describe("What goes in each prop that takes content"),
    never: z.record(text, text).optional().describe("Components that must not go in its children, and why"),
    parts: z.record(text, text).describe("What each part is. Placed by hand only as a last resort"),
    anatomy: text.optional().describe("The parts, in the order they go"),
    lastResort: text.optional().describe("What needs the parts, because the props can't do it"),
    partners: texts.optional(),
  }),
  behavior: z.strictObject({ states: texts, notes: texts }),
  content: texts.optional(),
  accessibility: z.strictObject({
    pattern: z.strictObject({ name: text, url: z.url() }).optional().describe("In the W3C's ARIA Authoring Practices Guide"),
    keyboard: z.record(text, text).optional(),
    notes: texts.min(1),
    contrast: z
      .array(z.strictObject({ color: text, on: text, least: z.number(), light: z.number(), dark: z.number(), for: text }))
      .optional()
      .describe("Measured by the build"),
  }),
  related: z.record(text, text),
  decisions: z
    .array(z.strictObject({ id: text, title: text, why: text, tradeoffs: texts }))
    .optional()
    .describe("The decisions behind it. All of it is in ../decisions.json"),
  design: z
    .record(text, z.strictObject({ type: z.enum(["variant", "boolean", "text", "slot"]), prop: text, options: texts.optional() }))
    .describe("The properties a design tool's version of it should have, and the prop each one is"),
  aiHints: z.strictObject({ keywords: texts.min(1), aliases: texts.min(1) }),
  props: z.record(text, z.record(text, prop)),
});

export const jsonSchema = { title: "Component metadata", ...z.toJSONSchema(schema) };
