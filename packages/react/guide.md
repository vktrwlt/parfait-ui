## Set up

```tsx
import "@parfait-ui/react/styles.css"; // once, in the app's entry file
import { Button, Card, Field, Heading, Stack } from "@parfait-ui/react";
```

Needs React 19, and `<meta name="viewport" content="width=device-width, initial-scale=1">`, or phones get the desktop layout. The stylesheet also sets the page's background, text color and font, and follows the device's light or dark mode.

`Provider` around the app chooses light or dark, the brand and the density. It is optional. `useProvider()` reads and changes them.

## Rules

**Components**

- Set a component up with its props: `<Select label="Role" options={…} />`, `<Menu trigger={…} items={…} />`, `<Dialog trigger={…} title="…" actions={…}>`. Placing parts by hand, such as `Field.Label`, is a last resort, and replaces what the props would make.
- Use them instead of plain HTML, also for text, links, tables and images. If one is missing, such as a chart, use plain HTML, style only its layout, and tell the person. Don't build a styled copy.
- Change looks with `appearance`, `size` and `tone`, never with `className` or `style`. `style` is only for size and place.
- Only the props in these docs exist: `gap` not `spacing`, `align` and `justify` not `alignItems` and `justifyContent`, `tone` or `appearance` not `variant` or `severity`, `errorMessage` not `error`, `description` not `helperText`, `isDisabled` not `disabled`. There is no `sx`, `mb` or `fullWidth`.
- `Button` takes `onPress`, not `onClick`. One with only an icon needs an `aria-label`.
- Icons: `import { IconSearch } from "@parfait-ui/icons"`. Give no `size` inside a component. Never draw an `<svg>`.
- In tests, find things by role and name, or by `data-testid`, which every component but `Provider` takes.

**Which one**

- Text `Field`, with `isMultiline` for several lines. Amount `NumberField`, rough amount `Slider`, date or range `DatePicker`, time `TimeField`, files `FileField`, search `SearchField`, a code from a text message `OtpField`.
- Yes or no `Checkbox`, or `Switch` when it applies at once. One of a few `RadioGroup`, of up to ten `Select`, of many `ComboBox`. Several of a few `CheckboxGroup`, of many `MultiSelect`. A view, outside a form, `ToggleGroup`.
- Over the page: a question `Dialog`, details `Drawer`, anything to press `Popover`, a few words `Tooltip`, actions `Menu`.
- Moving around: a site `NavigationMenu`, an app `Sidebar`, parts of a page `Tabs`.
- Rows with a picture or a button `Item`, columns `Table`, columns to sort, search or tick `DataTable`, nothing to show `Empty`.
- Waiting: `isPending` on the `Button`, `Spinner` for a short wait, `ProgressBar` for a long one, `Skeleton` for a known layout.
- It worked: `toast("Project saved")`, with one `<Toaster />` in the app. Something to fix: `Alert`, with its buttons in `actions`.

**Forms**

- Inputs take `label`, `description`, `errorMessage`, `value`, `onChange`, `name`, `isRequired`, `isInvalid`, `isReadOnly` and `isDisabled`. `onChange` gets the value, not an event. A `Checkbox` has `isSelected`.
- Every input needs a `label`, or an `aria-label` where there is no room.
- Put fields straight in `Form`, sections in `Fieldset`, buttons in its `actions`. It spaces them. A failed submit is `serverError` on the `Field`.
- Dates are text, "2026-12-24", and times "09:30". A range is `{ start, end }`.

**Layout**

- Arrange with `Stack` and `Grid`, not `<div style>`. Components have no margins. Only `Box`, `Stack`, `Grid` and `Card` take `padding`, `gap`, `bg`, `border`, `radius`, `shadow` and `maxWidth`.
- Leave `gap` and `padding` out where the default fits. Else use names, from near to far: `title` (a title and its text), `inline` (buttons side by side), `choices` (short things in a group), `fields`, `section`. A number is steps of 4px, for an exact size only.
- Start from the phone: `<Grid columns={{ base: 1, md: 3 }}>`. `sm` is from 640px, `md` from 768px, `lg` from 1024px. One value is for every screen.
- A page is `<Stack as="main" center maxWidth="xl" padding={4}>`. A list of rows is `Item` in `<Stack as="ul" dividers>`, in a `Card`. Text beside a `Button` needs `align="baseline"`.
- Text to read: `gap="heading"` under a heading, `gap="paragraphs"` between paragraphs, `gap="subsection"` between parts. A marketing page has sizes of its own: start from the example "landing-page".

**Colors and your own CSS**

- Never write a raw color. As a prop, `bg="subtle"` or `color="muted"`. In CSS, `var(--parfait-bg-subtle)` or `var(--parfait-fg-muted)`. They follow light and dark.
- Never give a `--parfait-` variable another value. For a color of your product's own, use `defineTokens`: see "own-color" in `Box`.
- What stays in view takes `core.zIndex.header` or `core.zIndex.sticky` from `@parfait-ui/react/tokens`, never a number: see "sticky-header" in `Box`.
