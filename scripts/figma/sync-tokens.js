// Runs in Figma, after the lists that figma.mjs puts above it. Finds everything by name, so running it again only changes what is different.
const kebab = (s) => s.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
const near = (a, b) =>
  typeof a === "object" && a && typeof b === "object" && b
    ? Object.keys(b).every((k) => near(a[k], b[k]))
    : typeof b === "number"
      ? Math.abs(a - b) < 0.001
      : a === b;
const report = { made: 0, changed: [], extra: [], same: 0 };
const collections = await figma.variables.getLocalVariableCollectionsAsync();
const local = await figma.variables.getLocalVariablesAsync();
const nameOf = Object.fromEntries(collections.map((c) => [c.id, c.name]));
const have = Object.fromEntries(local.map((v) => [v.name, v]));
const wanted = [];
let head;
for (const line of LINES.split("\n")) {
  if (line[0] === "#") {
    const [collection, group, type, scopes, css, follows] = line.slice(1).split("|");
    head = { collection, group, type, scopes: scopes ? scopes.split(",") : [], css, follows };
    continue;
  }
  const [, own, sign, value, about = ""] = /^([^=>]+)([=>])([^|]*)(?:\|(.*))?$/.exec(line);
  const css = `${head.css}-${kebab(own)}`;
  wanted.push({ ...head, name: `${head.group}/${own}`, css, about, ...(sign === ">" ? { to: value } : { value }) });
}
const cssOf = Object.fromEntries(wanted.map((w) => [w.name, w.css]));
const parse = ({ type, value }) => {
  if (type === "STRING") return value;
  if (type === "FLOAT") return Number(value);
  const [r, g, b, a = 1] = value.match(/../g).map((h) => parseInt(h, 16) / 255);
  return { r, g, b, a };
};
// All of them first, so each can point at any other.
for (const w of wanted) {
  if (have[w.name] && nameOf[have[w.name].variableCollectionId] !== w.collection) throw new Error(`${w.name} is in another collection`);
  if (have[w.name]) continue;
  report.made++;
  if (isCheck) {
    report.changed.push(`${w.name}: missing`);
    continue;
  }
  let collection = collections.find((c) => c.name === w.collection);
  if (!collection) {
    collection = figma.variables.createVariableCollection(w.collection);
    collection.renameMode(collection.modes[0].modeId, "Value");
    if (w.collection === "Primitives") collection.hiddenFromPublishing = true;
    collections.push(collection);
  }
  have[w.name] = figma.variables.createVariable(w.name, collection, w.type);
}
for (const w of wanted) {
  const v = have[w.name];
  if (!v) continue;
  const mode = Object.keys(v.valuesByMode)[0],
    is = v.valuesByMode[mode];
  const value = w.to ? { type: "VARIABLE_ALIAS", id: have[w.to]?.id } : parse(w);
  const syntax = w.follows ? `var(${w.css}, ${cssOf[w.to] ? `var(${cssOf[w.to]})` : have[w.to].codeSyntax.WEB})` : `var(${w.css})`;
  const wrong = [];
  if (!near(is, value) || Boolean(is?.type) !== Boolean(w.to)) {
    wrong.push("value");
    if (!isCheck) v.setValueForMode(mode, value);
  }
  if ([...v.scopes].sort().join() !== [...w.scopes].sort().join()) {
    wrong.push("scopes");
    if (!isCheck) v.scopes = w.scopes;
  }
  if (v.codeSyntax.WEB !== syntax) {
    wrong.push("css");
    if (!isCheck) v.setVariableCodeSyntax("WEB", syntax);
  }
  if (v.description !== w.about) {
    wrong.push("description");
    if (!isCheck) v.description = w.about;
  }
  if (wrong.length) report.changed.push(`${w.name}: ${wrong.join(", ")}`);
  else report.same++;
}
const names = new Set(wanted.map((w) => w.name));
report.extra = local.filter((v) => !names.has(v.name) && (!ONLY.length || ONLY.includes(v.name.split("/")[0]))).map((v) => v.name);

const effectStyles = await figma.getLocalEffectStylesAsync();
for (const { name, about = "", layers } of EFFECTS) {
  let style = effectStyles.find((s) => s.name === name);
  const effects = layers.map(({ color: [r, g, b, a], x, y, blur, spread }) => ({
    type: "DROP_SHADOW",
    color: { r, g, b, a },
    offset: { x, y },
    radius: blur,
    spread,
    visible: true,
    blendMode: "NORMAL",
  }));
  if (style && style.effects.length === effects.length && effects.every((e, i) => near(style.effects[i], e))) {
    report.same++;
    continue;
  }
  report.changed.push(`${name}: shadow`);
  if (isCheck) continue;
  if (!style) {
    style = figma.createEffectStyle();
    style.name = name;
  }
  style.effects = effects;
  style.description = about;
}

const textStyles = await figma.getLocalTextStylesAsync();
const settled = (name) => {
  let w = wanted.find((x) => x.name === name);
  while (w.to) w = wanted.find((x) => x.name === w.to);
  return parse(w);
};
const styleOf = { 400: "Regular", 500: "Medium", 600: "Semi Bold", 700: "Bold" };
for (const [name, family, size, weight, line, letters] of TEXTS) {
  let style = textStyles.find((s) => s.name === name);
  const fontName = { family: settled(family), style: styleOf[settled(weight)] };
  const look = {
    fontName,
    fontSize: settled(size),
    lineHeight: { unit: "PIXELS", value: line },
    letterSpacing: { unit: "PERCENT", value: letters },
    leadingTrim: name.startsWith("Control/") ? "CAP_HEIGHT" : "NONE",
  };
  if (style && Object.entries(look).every(([key, value]) => near(style[key], value))) {
    report.same++;
    continue;
  }
  report.changed.push(`${name}: text style`);
  if (isCheck) continue;
  await figma.loadFontAsync(fontName);
  if (!style) {
    style = figma.createTextStyle();
    style.name = name;
  }
  Object.assign(style, look);
  for (const [field, to] of [
    ["fontFamily", family],
    ["fontSize", size],
  ])
    style.setBoundVariable(field, have[to]);
}
const first = report.made === wanted.length;
return { ...report, changed: first ? report.changed.length : report.changed, collections: collections.map((c) => [c.name, c.id]) };
