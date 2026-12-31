// Turns the token files into what Figma can hold: `dist/figma.json`, which `pnpm figma` makes into code that Figma runs.
// - A color or a size is a variable, and points at the one it points at here.
// - A shadow, or the look of a text, is a style: a variable can't hold more than one value.
// - What people pick from is only what they may use: raw values are there, and hidden.
import { systemTokens } from "./plugin.mjs";

/** Fonts of a device have no name in Figma, so another stands in. */
const standIns = { "system-ui": "Inter", "ui-monospace": "Roboto Mono" };
const fills = ["FRAME_FILL", "SHAPE_FILL"];
/** Where Figma offers each: by group, or by the start of the name of a component token. */
const scopes = {
  bg: fills,
  fg: ["TEXT_FILL", "SHAPE_FILL", "STROKE_COLOR"],
  border: ["STROKE_COLOR"],
  inset: ["GAP"],
  gap: ["GAP"],
  padding: ["GAP"],
  size: ["WIDTH_HEIGHT"],
  width: ["WIDTH_HEIGHT"],
  radius: ["CORNER_RADIUS"],
  font: ["FONT_FAMILY"],
  fontSize: ["FONT_SIZE"],
  fontWeight: ["FONT_WEIGHT"],
  opacity: ["OPACITY"],
};

/** As in `packages/styles/src/text.css.ts`: a size, a line height in steps of 4px, and the space between letters. */
const looks = [
  ...["label", "body", "bodyLarge"].flatMap((size) => [
    ["Text", size, "regular", "text"],
    ["Text", size, "bold", "text"],
  ]),
  ["Heading", "label", "heading", "text"],
  ["Heading", "titleSmall", "heading", "heading"],
  ["Heading", "title", "heading", "heading", "title"],
  ["Heading", "titleLarge", "heading", "heading", "titleLarge"],
  ["Heading", "headline", "heading", "heading", "headline"],
  ...["displaySmall", "display", "displayLarge"].map((size) => ["Heading", size, "heading", "display", "display"]),
  // The one line of a control, which goes up to the next step.
  ...["label", "body", "title"].map((size) => ["Control", size, "bold", "control"]),
];

const px = ({ value, unit }) => (unit === "rem" ? value * 16 : value);
const rgba = ({ components, alpha = 1 }) => [...components, alpha].map((c) => Number(c.toFixed(4)));

export function figmaTokens({ prefix }) {
  const { cssName } = systemTokens({ prefix });
  return {
    name: "figma-tokens",
    build({ resolver, outputFile }) {
      const { sets, modifiers } = resolver.source;
      const defaults = Object.fromEntries(Object.entries(modifiers).map(([name, { default: is }]) => [name, is]));
      const isIn = (file, id) => {
        const [group, name] = id.split(".");
        return Boolean(file[group]?.[name]);
      };
      const component = sets.component.sources[0],
        primitive = [sets.primitive.sources[0], ...modifiers.brand.contexts[defaults.brand]];
      const isComponent = (id) => id.split(".")[0] in component;
      const isRaw = (id) => primitive.some((file) => isIn(file, id)) && !isComponent(id);
      const collectionOf = (id, { $type }) =>
        isRaw(id)
          ? "Primitives"
          : isComponent(id)
            ? "Component"
            : $type === "color"
              ? "Color"
              : id.startsWith("opacity.") || ($type === "dimension" && !id.startsWith("fontSize."))
                ? "Size"
                : "Type";

      const file = (theme) => {
        const all = resolver.apply({ ...defaults, theme }),
          base = resolver.apply(defaults),
          variables = [],
          effects = [];
        for (const [id, token] of Object.entries(all)) {
          const { $type, $value, aliasChain } = token,
            { $description } = base[id],
            [group, name] = id.split("."),
            to = aliasChain?.[0];
          if ($type === "shadow") {
            if (!isComponent(id))
              effects.push({
                name: id.replace(".", "/"),
                about: $description,
                layers: $value.map((l) => ({ color: rgba(l.color), x: px(l.offsetX), y: px(l.offsetY), blur: px(l.blur), spread: px(l.spread) })),
              });
            continue;
          }
          // Figma has no use for "1.5 times the size": the text styles have it in pixels or percent. It has no variable for motion, and stacks by the order of layers.
          if (["lineHeight", "letterSpacing", "duration", "easing", "zIndex"].includes(group)) continue;
          const value =
            $type === "color"
              ? rgba($value)
              : $type === "dimension"
                ? px($value)
                : $type === "fontFamily"
                  ? (standIns[[$value].flat()[0]] ?? [$value].flat()[0])
                  : // Figma counts it in percent.
                    group === "opacity"
                    ? $value * 100
                    : $value;
          const own = `var(${cssName(id)}`;
          variables.push({
            in: collectionOf(id, token),
            name: id.replace(".", "/"),
            type: { color: "COLOR", fontFamily: "STRING" }[$type] ?? "FLOAT",
            scopes: isRaw(id) ? [] : (scopes[group] ?? scopes[/^[a-z]+/.exec(name)[0]]),
            css: isComponent(id) && !name.startsWith("padding") && name !== "size" ? `${own}, var(${cssName(to)}))` : `${own})`,
            ...($description && { about: $description }),
            ...(to ? { to: to.replace(".", "/") } : { value }),
          });
        }
        const texts = looks.map(([kind, size, weight, line, letters]) => {
          const fontSize = px(all[`fontSize.${size}`].$value),
            high = fontSize * all[`lineHeight.${line}`].$value;
          return {
            name: `${kind}/${size}${kind === "Text" && weight === "bold" ? " bold" : ""}`,
            family: `font/${kind === "Heading" ? "heading" : "body"}`,
            size: `fontSize/${size}`,
            weight: `fontWeight/${weight}`,
            line: (line === "control" ? Math.ceil(high / 4) : Math.round(high / 4)) * 4,
            letters: letters ? Number((all[`letterSpacing.${letters}`].$value * 100).toFixed(4)) : 0,
          };
        });
        return { variables, effects, texts };
      };
      outputFile("figma.json", `${JSON.stringify(Object.fromEntries(Object.keys(modifiers.theme.contexts).map((theme) => [theme, file(theme)])))}\n`);
    },
  };
}
