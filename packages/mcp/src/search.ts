import type { Component } from "./types.js";

/** Words that say nothing about which component is meant. */
const common = new Set(
  "a an and are as at be by can do for from has have how i in into is it its let me my need needs of on one or so some someone something that the their them then there they this to use tell but were after before while without user users want when which who with you your people person show shows make add component".split(
    " ",
  ),
);

/** "Saving" and "saved" to one word. Rough, but the same on both sides. */
const stem = (word: string) =>
  word
    .replace(/(?:ies|ied)$/, "y")
    .replace(/(?:ings?|ed|es|s)$/, "")
    .replace(/(.)\1$/, "$1")
    .replace(/e$/, "");
export const wordsOf = (text: string) => (text.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((w) => !common.has(w)).map((w) => (w.length > 3 ? stem(w) : w));

/** What says most about a component weighs most. */
const fields = (c: Component): [weight: number, texts: string[]][] => [
  [6, [c.name.replace(/(?<=[a-z])(?=[A-Z])/g, " "), ...c.metadata.aiHints.aliases]],
  [5, c.metadata.aiHints.keywords],
  [4, c.metadata.usage.useCases],
  [1.5, [c.parts[0].description]],
];

/** The components that fit a need best, best first. Rare words count more than ones many components share. */
export function search(components: Component[], need: string): Component[] {
  const wanted = [...new Set(wordsOf(need))];
  const known = components.map((c) => ({ c, fields: fields(c).map(([weight, texts]) => ({ weight, texts: texts.map(wordsOf) })) }));
  const rarity = new Map(
    wanted.map((w) => {
      const holders = known.filter((k) => k.fields.some((f) => f.texts.some((t) => t.includes(w)))).length;
      return [w, Math.log(1 + components.length / (1 + holders))];
    }),
  );
  return known
    .map(({ c, fields }) => {
      let score = 0;
      // Each word counts once, where it says most. A whole phrase that matches says more than its words.
      for (const w of wanted) score += rarity.get(w)! * Math.max(0, ...fields.filter((f) => f.texts.some((t) => t.includes(w))).map((f) => f.weight));
      for (const f of fields) for (const t of f.texts) if (t.length > 1 && t.every((w) => wanted.includes(w))) score += f.weight * 1.5;
      return { c, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.c);
}
