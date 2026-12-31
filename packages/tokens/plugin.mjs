// Turns the token files into what the components import: `dist/index.js` and its types, and `dist/about.js` for the docs.
// Terrazzo reads, checks and combines the files. This says what they become:
// - One variable for light and dark: `light-dark(…, …)`.
// - A brand has its raw colors, and densities have the sizes, so a section of a page can have its own.
// - What else a brand changes, such as its corners, is only written out when two brands differ in it.
// - Screen widths are numbers, not variables: a media query can't read one.
// - A component token falls back to the one it points at, so nothing is declared until a theme sets it.
import { transformCSSValue, transformShadowLayer } from "@terrazzo/token-tools/css";

const kebab = (s) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`).replace(".", "_");
const mapValues = (all, to) => Object.fromEntries(Object.entries(all).map(([key, value]) => [key, to(value, key)]));
/** { "bg.page": x } to { bg: { page: x } }. */
const grouped = (all) => {
  const groups = {};
  for (const [id, value] of Object.entries(all)) {
    const [group, name] = id.split(".");
    // Half a step is `1_5` in the files and in CSS, where a name can't have a point, and 1.5 everywhere else.
    (groups[group] ??= {})[group === "space" ? name.replace("_", ".") : name] = value;
  }
  return groups;
};

/** The names in a file: `bg.page`. */
const idsIn = (file) =>
  Object.entries(file).flatMap(([group, values]) =>
    group.startsWith("$")
      ? []
      : Object.keys(values)
          .filter((name) => !name.startsWith("$"))
          .map((name) => `${group}.${name}`),
  );

/** "night-shift" to "Night shift". */
const titleOf = (name) => name.replaceAll("-", " ").replace(/^./, (c) => c.toUpperCase());

export function systemTokens({ prefix }) {
  const cssName = (id) => {
    const [group, name] = id.split(".");
    return group === "palette" ? `--${prefix}-raw-${name}` : `--${prefix}-${kebab(group)}-${kebab(name)}`;
  };
  const reference = (id) => `var(${cssName(id)})`;

  return {
    name: "system-tokens",
    /** Also for the file that Figma gets. */
    cssName,
    build({ resolver, outputFile, context }) {
      const stop = (message) => context.logger.error({ group: "plugin", label: "tokens", message });
      const { sets, modifiers } = resolver.source;
      const [brands, themes, densities] = ["brand", "theme", "density"].map((name) => Object.keys(modifiers[name].contexts));
      const brandFiles = modifiers.brand.contexts;
      /** The raw colors that each brand has of its own. */
      const ofBrand = brandFiles[modifiers.brand.default]
        .flatMap(idsIn)
        .filter((id) => id.startsWith("palette.") && !idsIn(sets.primitive.sources[0]).includes(id));
      const shared = idsIn(sets.primitive.sources[0]);
      const primitive = ["palette.white", ...ofBrand, ...shared.filter((id) => id !== "palette.white")];
      const byDensity = idsIn(modifiers.density.contexts.normal[0]);
      const isComponent = (id) => id.split(".")[0] in sets.component.sources[0];
      const tierOf = (id) => (primitive.includes(id) ? "primitive" : isComponent(id) ? "component" : "semantic");

      // --- What Terrazzo can't know about our files -------------------------

      for (const [name, { contexts }] of Object.entries(modifiers)) {
        if (name === "brand") {
          const semantic = idsIn(sets.semantic.sources[0]);
          const canSet = (id) =>
            id.startsWith("palette.")
              ? primitive.includes(id)
              : isComponent(id)
                ? idsIn(sets.component.sources[0]).includes(id)
                : semantic.includes(id) && /^(font\.|fontWeight\.heading$|letterSpacing\.|radius\.(mark|item|control|surface)$)/.test(id);
          for (const [brand, files] of Object.entries(contexts)) {
            if (!/^[a-z][a-z\d]*(-[a-z\d]+)*$/.test(brand)) stop(`${brand}: name a brand in small letters, such as "night-shift"`);
            const has = files.flatMap(idsIn);
            for (const id of has)
              if (!canSet(id))
                stop(
                  `${brand}: ${id} is nothing a brand can set. It has raw colors, fonts, fontWeight.heading, letterSpacing, the corners by purpose, and component tokens that aren't a size`,
                );
            for (const id of ofBrand) if (!has.includes(id)) stop(`${brand}: ${id} is missing. Each brand has all of the greys and of its main color`);
          }
          continue;
        }
        const all = mapValues(contexts, (files) => files.flatMap(idsIn));
        for (const [a, ids] of Object.entries(all))
          for (const b of Object.keys(all)) for (const id of ids) if (!all[b].includes(id)) stop(`${id} is in ${a}, and missing in ${b}`);
      }
      // Terrazzo's own checks read only the default context of each.
      for (const { contexts } of [modifiers.theme, modifiers.density])
        for (const [name, files] of Object.entries(contexts))
          for (const file of files)
            for (const id of idsIn(file)) {
              const [group, key] = id.split(".");
              const { $type = file[group].$type, $value } = file[group][key];
              const scale = group === "size" || key === "size" ? "sizing" : "space";
              if ($type === "dimension" && !String($value).startsWith(`{${scale}.`))
                stop(`${id} in ${name} is not on the scale. Point it at a step, such as "{${scale}.4}"`);
            }
      const inTheme = (input) =>
        resolver.apply({ brand: modifiers.brand.default, theme: modifiers.theme.default, density: modifiers.density.default, ...input });
      const base = inTheme({});
      const pointsAt = (token) => token.aliasChain?.[0];
      // Editors, Figma, the docs and agents all show it. The raw colors and the scales are explained as a group.
      for (const [id, { $description }] of Object.entries(base))
        if (tierOf(id) !== "primitive" && !$description?.trim())
          stop(`${id} doesn't say what it is for. Give it a $description, in the light or the normal file if it has several`);
      for (const input of [...brands.map((brand) => ({ brand })), ...themes.map((theme) => ({ theme }))])
        for (const [id, token] of Object.entries(inTheme(input))) {
          const to = pointsAt(token);
          if (token.$type === "color" && !to) {
            const { hex, components, alpha = 1 } = token.$value;
            const right = hex && [1, 3, 5].map((i) => Number((parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(4)));
            // Tools read the components and people read the hex, so they must be the same color.
            if (tierOf(id) === "primitive" && (!right || right.some((c, i) => Math.abs(c - components[i]) > 0.0005)))
              stop(`${id}: "hex" and "components" are not the same color. For ${hex}, the components are [${right || "missing"}]`);
            if (tierOf(id) !== "primitive" && alpha === 1) stop(`${id} has a color of its own. Point it at one in palette`);
          }
          if (tierOf(id) === "semantic" && to && tierOf(to) === "component") stop(`${id} points at ${to}, which is only for one component`);
          if (tierOf(id) === "component" && !to) stop(`${id} has a value of its own. Point it at a semantic token`);
          if (tierOf(id) === "component" && to && tierOf(to) !== "semantic" && !/^(space|sizing)\./.test(to))
            stop(`${id} points at ${to}. A component token points at a semantic one`);
        }

      const lightness = ({ components }) =>
        components.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
      // Every hue has the same main steps, so nobody has to look up which exist. A half step is only where something uses it.
      const mainSteps = [0, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
      const stepsOf = (list) => {
        const hues = {};
        for (const id of list.filter((id) => id.startsWith("palette.") && id !== "palette.white")) {
          const [, hue, step] = /^palette\.([a-z]+)(\d+)$/.exec(id) ?? [];
          if (!hue || step % 50 || step > 900) stop(`${id} is not on the color scale. It is white, or a hue and a step of 50 from 0 to 900`);
          else (hues[hue] ??= []).push(Number(step));
        }
        return hues;
      };
      const allSteps = stepsOf(primitive);
      for (const [hue, steps] of Object.entries(allSteps))
        for (const step of mainSteps) if (!steps.includes(step)) stop(`palette.${hue}${step} is missing. Every hue has 0, 50, and 100 to 900`);
      // One left out would be a color of another hue.
      for (const [brand, files] of Object.entries(brandFiles))
        for (const [hue, steps] of Object.entries(stepsOf(files.flatMap(idsIn))))
          for (const step of allSteps[hue] ?? [])
            if (!steps.includes(step)) stop(`${brand}: palette.${hue}${step} is missing. A brand that changes a hue changes all of it`);
      for (const brand of brands) {
        const shades = Object.entries(inTheme({ brand })).flatMap(([id, t]) => {
          const [, hue, step] = /^palette\.([a-z]+)(\d+)$/.exec(id) ?? [];
          return hue ? [{ id, hue, step: Number(step), is: lightness(t.$value) }] : [];
        });
        shades
          .sort((a, b) => a.hue.localeCompare(b.hue) || a.step - b.step)
          .forEach((shade, i, all) => {
            const before = all[i - 1];
            if (before?.hue === shade.hue && shade.is >= before.is) stop(`${brand}: ${shade.id} is not darker than ${before.id}. A higher number is darker`);
          });
        const corners = ["mark", "item", "control", "surface"].map((name) => ({ name, is: inTheme({ brand })[`radius.${name}`].$value.value }));
        for (const [i, { name, is }] of corners.slice(1).entries())
          if (is < corners[i].is)
            stop(`${brand}: radius.${name} is smaller than radius.${corners[i].name}. A shape inside another never has the larger corner`);
      }

      const screens = Object.fromEntries(
        Object.entries(base)
          .filter(([id]) => id.startsWith("screen."))
          .map(([id, t]) => [id.split(".")[1], t.$value.value]),
      );
      Object.entries(screens).reduce(
        ([before, least], [name, width]) => {
          if (width <= least) stop(`screen.${name} is not wider than screen.${before}. They go from narrow to wide`);
          return [name, width];
        },
        ["base", 0],
      );

      // --- Values as CSS ----------------------------------------------------

      const color = ({ components, alpha = 1 }) => {
        const [r, g, b] = components.map((c) => Math.round(c * 255));
        return alpha < 1 ? `rgb(${r} ${g} ${b} / ${alpha})` : `#${[r, g, b].map((c) => c.toString(16).padStart(2, "0")).join("")}`;
      };
      const pair = ([light, dark]) => `light-dark(${light}, ${dark})`;
      /** One token as CSS, from what it is in each mode. `isRaw` writes the colors themselves, not the variables of the brand. */
      const css = (id, { brand, density, isRaw } = {}) => {
        const [light, dark] = ["light", "dark"].map((theme) => inTheme({ theme, ...(brand && { brand }), ...(density && { density }) })[id]);
        if (light.$type === "color") return pair([light, dark].map((t) => (pointsAt(t) && !isRaw ? reference(pointsAt(t)) : color(t.$value))));
        if (pointsAt(light)) return reference(pointsAt(light));
        if (light.$type === "shadow")
          return light.$value
            .map((layer, i) => transformShadowLayer(layer, { tokensSet: base, colorValue: pair([layer, dark.$value[i]].map((l) => color(l.color))) }))
            .join(", ");
        return String(transformCSSValue(light, { tokensSet: base, transformAlias: (t) => reference(t.id) }));
      };

      const ids = Object.keys(base).filter((id) => !id.startsWith("palette.") && !id.startsWith("screen."));
      const cssOf = (list, options) => Object.fromEntries(list.map((id) => [id, css(id, options)]));
      const own = ids.filter((id) => !isComponent(id));
      const colors = own.filter((id) => base[id].$type === "color");
      const follows = Object.fromEntries(ids.filter((id) => isComponent(id) && !byDensity.includes(id)).map((id) => [id, pointsAt(base[id])]));
      const usedColors = new Set(themes.flatMap((theme) => Object.values(inTheme({ theme })).map(pointsAt)));
      for (const id of primitive)
        if (/^palette\.[a-z]+[1-9]50$/.test(id) && !usedColors.has(id)) stop(`${id} is used by nothing. A half step is only there for something that needs it`);
      const variables = (all) => Object.fromEntries(Object.entries(all).map(([id, value]) => [cssName(id), value]));

      // Every color is in the CSS, for the tokens an app adds. What no brand changes is there once.
      const inBrands = new Set(Object.values(brandFiles).flatMap((files) => files.flatMap(idsIn)));
      const palettes = mapValues(brandFiles, (_, brand) =>
        Object.fromEntries(
          Object.entries(inTheme({ brand }))
            .filter(([id]) => id.startsWith("palette."))
            .map(([id, t]) => [id, color(t.$value)]),
        ),
      );
      const only = (all, is) => variables(Object.fromEntries(Object.entries(all).filter(([id]) => is(id))));

      // Fonts, corners and components. A section in dark mode says its tokens again, so a variable that a brand sets would be
      // lost there. Instead the brand sets a switch, which sections pass on, and the token has the value of each brand
      // behind its switch: `initial` lets the value through, and an empty one leaves nothing.
      const isIn = (id, brand) => (isComponent(id) ? reference(pointsAt(inTheme({ brand })[id])) : css(id, { brand }));
      const differing = ids.filter((id) => !byDensity.includes(id) && new Set(brands.map((brand) => isIn(id, brand))).size > 1);
      const switchOf = (brand) => `--${prefix}-brand-${brand}`;
      const switches = (on) => (differing.length ? Object.fromEntries(brands.map((brand) => [switchOf(brand), brand === on ? "initial" : " "])) : {});

      const values = {
        prefix,
        defaultBrand: modifiers.brand.default,
        brandInfo: mapValues(brandFiles, ([{ $description = "" }], brand) => ({ title: titleOf(brand), description: $description })),
        screens,
        tokens: grouped(cssOf(own, { isRaw: true })),
        component: grouped(follows),
        densities: Object.fromEntries(
          densities.map((density) => [
            density,
            grouped(
              cssOf(
                byDensity.filter((id) => !isComponent(id)),
                { density },
              ),
            ),
          ]),
        ),
        componentSizes: Object.fromEntries(densities.map((density) => [density, grouped(cssOf(byDensity.filter(isComponent), { density }))])),
        brands: Object.fromEntries(brands.map((brand) => [brand, grouped(cssOf(colors, { brand, isRaw: true }))])),
        vars: grouped(Object.fromEntries(ids.map((id) => [id, id in follows ? `var(${cssName(id)}, ${reference(follows[id])})` : reference(id)]))),
        themeStyles: variables(cssOf(own.filter((id) => !byDensity.includes(id)))),
        brandVars: mapValues(palettes, (all, brand) => ({ ...only(all, (id) => inBrands.has(id)), ...switches(brand) })),
        brandStyles: variables(Object.fromEntries(differing.map((id) => [id, brands.map((brand) => `var(${switchOf(brand)}, ${isIn(id, brand)})`).join(" ")]))),
        brandValues: Object.fromEntries(
          brands.map((brand) => [
            brand,
            variables(Object.fromEntries(differing.map((id) => [id, isComponent(id) ? isIn(id, brand) : css(id, { brand, isRaw: true })]))),
          ]),
        ),
        brandComponents: Object.fromEntries(
          brands.map((brand) => [brand, grouped(Object.fromEntries(Object.keys(follows).map((id) => [id, pointsAt(inTheme({ brand })[id])])))]),
        ),
        sharedColors: only(palettes[modifiers.brand.default], (id) => !inBrands.has(id)),
        palette: Object.fromEntries(primitive.filter((id) => id.startsWith("palette.")).map((id) => [id.split(".")[1], reference(id)])),
        palettes: mapValues(palettes, (all) => grouped(all).palette),
        densityVars: Object.fromEntries(densities.map((density) => [density, variables(cssOf(byDensity, { density }))])),
      };

      // --- The files --------------------------------------------------------

      const made = "// Made by Terrazzo from the files in `src`. Change those, not this.\n";
      const comment = {
        prefix: "Every CSS variable starts with this.",
        defaultBrand: "The brand of an app that doesn't name one.",
        brandInfo: "What each brand is called, and the first line of its file.",
        screens: "Screen widths in pixels where a layout can change, from narrow to wide.",
        tokens: "The first two tiers in the default brand, in normal density. Without the raw colors.",
        component: 'What each component token follows, such as "bg.primary", in the default brand.',
        densities: "Every spacing token, for each density.",
        componentSizes: "The sizes that belong to one component, for each density.",
        brands: "The colors of each brand.",
        vars: "Token references, e.g. `vars.bg.accent` is `var(--parfait-bg-accent)`. A component token falls back to the one it follows.",
        themeStyles:
          "Everything but the spacing, as a flat `--parfait-*` to value map. The colors come from `brandVars`, so a brand inside another, or a dark section inside a brand, gets the right ones.",
        brandVars: "The raw colors that differ between brands, as CSS variables, for each of them, and the switch of the brand. Components never use them.",
        brandStyles: "Fonts, corners and components in which brands differ, for wherever `themeStyles` is. Empty when they don't.",
        brandValues: "What those are, in each brand.",
        brandComponents: "What each component token follows, in each brand.",
        sharedColors: "The raw colors that are the same in every brand.",
        palette: "Every raw color, as a reference: `palette.blue50` is `var(--parfait-raw-blue50)`. Only for the tokens that an app adds.",
        palettes: "What those are in each brand, to measure contrast.",
        densityVars: "The spacing, for each density. Separate, so a themed section keeps the density around it.",
      };
      const doc = (text, indent = "") => (text ? `${indent}/** ${text.replaceAll("*/", "* /")} */\n` : "");
      const key = (name) => (/^\d+(\.\d+)?$|^[a-zA-Z_]\w*$/.test(name) ? name : JSON.stringify(name));
      const shape = (groups) =>
        `{\n${Object.entries(groups)
          .map(
            ([group, names]) =>
              `${doc(notes[group], "  ")}  readonly ${key(group)}: {\n${Object.keys(names)
                .map((name) => `${doc(base[`${group}.${name}`]?.$description, "    ")}    readonly ${key(name)}: string;`)
                .join("\n")}\n  };`,
          )
          .join("\n")}\n}`;
      const files = [...Object.values(sets).flatMap((s) => s.sources), ...Object.values(modifiers).flatMap((m) => m.contexts[m.default])];
      const notes = Object.fromEntries(
        files.flatMap((file) => Object.entries(file).flatMap(([group, { $description }]) => ($description ? [[group, $description]] : []))),
      );
      const nameOf = `(group, name) => \`--\${prefix}-\${kebab(group)}-\${kebab(name)}\``;

      outputFile(
        "index.js",
        `${made}${Object.entries(values)
          .map(([name, value]) => `\n${doc(comment[name])}export const ${name} = ${JSON.stringify(value, null, 2)};\n`)
          .join("")}
const kebab = ${kebab};
/** "bg", "primaryHovered" to \`--parfait-bg-primary-hovered\`. */
export const cssName = ${nameOf};
`,
      );
      const flat = "Record<string, string>";
      const types = {
        prefix: "string",
        defaultBrand: "Brand",
        brandInfo: "Record<Brand, { title: string; description: string }>",
        screens: "Screens",
        tokens: "Tokens",
        component: "Record<string, Record<string, string>>",
        densities: "Record<Density, Spacing>",
        componentSizes: `Record<Density, Record<string, ${flat}>>`,
        brands: "Record<Brand, Colors>",
        vars: "Vars",
        themeStyles: flat,
        brandVars: `Record<Brand, ${flat}>`,
        brandStyles: flat,
        brandValues: `Record<Brand, ${flat}>`,
        brandComponents: `Record<Brand, Record<string, ${flat}>>`,
        sharedColors: flat,
        palette: "Record<PaletteColor, string>",
        palettes: "Record<Brand, Record<PaletteColor, string>>",
        densityVars: `Record<Density, ${flat}>`,
      };
      const union = (names) => names.map((name) => JSON.stringify(name)).join(" | ");
      const groupsOf = (list) => union([...new Set(list.map((id) => id.split(".")[0]))]);
      outputFile(
        "index.d.ts",
        `${made}
export type Brand = ${union(brands)};
export type Density = ${union(densities)};
/** A hue and a step from 0 to 900, where a higher number is darker. */
export type PaletteColor = ${union(Object.keys(values.palette))};
export interface Screens {
${Object.keys(screens)
  .map((name) => `${doc(base[`screen.${name}`].$description, "  ")}  readonly ${name}: number;`)
  .join("\n")}
}
/** Primitive and semantic. */
export interface Tokens ${shape(values.tokens)}
/** Where one component differs. */
export interface ComponentTokens ${shape(Object.fromEntries(Object.entries(values.vars).filter(([group]) => !(group in values.tokens))))}
export type Colors = Pick<Tokens, ${groupsOf(colors)}>;
export type Spacing = Pick<Tokens, ${groupsOf(byDensity.filter((id) => !isComponent(id)))}>;
export type Vars = Tokens & ComponentTokens;
${Object.entries(types)
  .map(([name, type]) => `\n${doc(comment[name])}export declare const ${name}: ${type};\n`)
  .join("")}
/** "bg", "primaryHovered" to \`--parfait-bg-primary-hovered\`. */
export declare const cssName: (group: string, name: string) => string;
`,
      );
      const about = {
        purposes: Object.fromEntries(
          [...ids, ...Object.keys(screens).map((name) => `screen.${name}`)].filter((id) => base[id].$description).map((id) => [id, base[id].$description]),
        ),
        notes,
        tiers: Object.fromEntries(ids.map((id) => [id, tierOf(id)])),
      };
      outputFile(
        "about.js",
        `${made}\n/** What each token is for, by "bg.page". */\nexport const purposes = ${JSON.stringify(about.purposes, null, 2)};\n\n/** What each group is for. */\nexport const notes = ${JSON.stringify(about.notes, null, 2)};\n\n/** Primitive, semantic or component, by "bg.page". */\nexport const tiers = ${JSON.stringify(about.tiers, null, 2)};\n`,
      );
    },
  };
}
