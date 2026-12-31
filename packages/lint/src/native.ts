/**
 * Every native control and what replaces it. The lint rule reports these, the table in Storybook lists
 * them, and tests/native.test.mjs checks that nothing in HTML is missing and every name exists.
 */
export const elements: Record<string, string> = {
  a: "Link",
  button: "Button, with onPress instead of onClick",
  datalist: "ComboBox",
  details: "Disclosure",
  dialog: "Dialog",
  fieldset: "Fieldset (or CheckboxGroup or RadioGroup, for choices)",
  form: "Form, with its buttons in actions",
  h1: "Heading with level={1}",
  h2: "Heading with level={2}",
  h3: "Heading with level={3}",
  h4: "Heading with level={4}",
  h5: "Heading with level={5}",
  h6: "Heading with level={6}",
  hr: "Separator",
  img: "Image (or Avatar, for a person)",
  meter: "Meter",
  ol: 'List with marker="number"',
  optgroup: "Select, with a group in options",
  option: "Select, with options",
  progress: "ProgressBar (or Spinner, for a short wait)",
  select: "Select (or MultiSelect, for several)",
  table: "Table",
  textarea: "Field with a label and isMultiline",
  ul: 'List, for points to read (or Stack as="ul", for rows)',
};

const text = "Field with a label";
export const inputs: Record<string, string> = {
  text,
  email: text,
  password: text,
  tel: text,
  url: text,
  color: 'Field with type="color"',
  checkbox: "Checkbox (or Switch, for a setting that applies right away)",
  date: "DatePicker",
  file: "FileField",
  number: "NumberField",
  radio: "RadioGroup",
  range: "Slider",
  search: "SearchField",
  time: "TimeField",
  "datetime-local": "DatePicker beside a TimeField",
  month: 'Field with type="month"',
  week: 'Field with type="week"',
  button: "Button",
  submit: 'Button with type="submit"',
  reset: 'Button with type="reset"',
  image: 'Button with type="submit" around an Image',
};

/** Left alone on purpose, and why. */
export const allowed: Record<string, string> = {
  "input type=hidden": "Nobody sees it.",
  label: "Each field brings its own. It is still needed around plain HTML.",
  legend: "Reported with its fieldset.",
  summary: "Reported with its details.",
  output: "Has no look of its own.",
};
