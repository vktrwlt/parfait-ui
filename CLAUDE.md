# Working on this design system

Storybook holds all documentation, and `README.md` only leads there. Never explain something in a second place. This file is the rule for making or changing anything people see.

"Foundations/Principles" in Storybook says what wins when two rules pull apart, in order: works for everyone, clear, space before color, the same everywhere, easy to get right. "Getting started/Design with the system" has the steps from a need to a screen, and "Governance/Contributing" says whether something belongs in the system. Follow them before writing a component.

## The polish rule

A component is finished when it looks deliberate next to the others, in light and dark, at all three densities, in every state. Working and accessible is not enough. Before you write one, read the closest existing component's file in `packages/styles/src` and reuse its decisions.

### Space

- **Every pair of neighbours has a gap that somebody chose.** A title, its text and its buttons never rely on line height to stay apart. This is the mistake that gave Alert a button stuck to its title.
- **Distance shows what belongs together.** From near to far: `gap.title` (a title and its text), `gap.label` (a label and its input), `gap.inline` (things in a row), `gap.message` or `gap.choices` (parts of one message or list), `gap.content` (separate parts), `gap.fields` (fields in a form), `gap.section` (sections of a form or page), `gap.actions` (above the buttons that finish something). Text to read has its own: `gap.heading` (a section's heading and its text), `gap.points` (a list), `gap.paragraphs` and `gap.subsection`. Marketing pages have two: `gap.display` (a display title and its text) and `gap.chapter` (the parts of the page). "Foundations/Spacing" in Storybook has the sizes and where they come from.
- **Buttons side by side are `gap.inline` apart, everywhere.** Fields are `gap.fields` apart, and the buttons that finish a form `gap.actions` below the last one. `Form` and `Dialog` do this. In layouts, use a gap by name (`gap="inline"`), not a number: names follow the density.
- **What opens stands 8px from what it opens from**: lists, menus, calendars, popovers and tooltips, at every density. Use `popupGap` in `packages/react/src/shared.ts`, never a number. Only a submenu stays against its menu, and a right-click menu opens at the pointer.
- **Rows that fill in never touch.** Anything that gets a background when hovered or picked stands `gap.rows` from the next one, in every direction: menus, lists of options, a sidebar, the days of a calendar. Otherwise a hovered row and the picked one beside it melt into one shape. Only a line between them, or joined buttons with borders, can take its place.
- **What shows on hover needs room too.** A background that appears on hover stays 4px away from the text and icons beside it. To keep a small button easy to press, let the button fill its place and draw a smaller background in it with `::before`, `inset.focusRing` from its edge, as the x of a tag does.
- **A slot for each part.** If people will put buttons or an icon in a component, give it a prop (`actions`, `icon`) that places them. Don't leave the spacing to whoever uses it.
- **Start from the phone.** What changes with the width of the screen changes at `sm`, `md` or `lg`, from `media` in `packages/styles/src/screens.ts`, never at a number. "Foundations/Screen sizes" says what each component does.
- The component spaces its inside. The layout around it spaces the outside. No margins on the outside.
- **How wide something may get** is a step of `width`, on the component and as `maxWidth`, never a number.
- Use semantic tokens, named by purpose. If none fits, add one with a value for compact, normal and comfortable. A component token, in `packages/tokens/src/component.tokens.json`, is only for what a brand changes on one component alone, or a size that belongs to one component. Values are only in the token files in `packages/tokens/src`, never in code. The exceptions are the parts of one drawing, such as the grip of `Resizable`, and the height at which one component starts to scroll. "Foundations/Architecture" has the files and the three tiers, and "Foundations/Tokens" how names are made.
- **A brand is one file** in `packages/tokens/src/brand`, and its name stands nowhere else but in `tokens.resolver.json`. Code, stories and tests take brands from `@parfait-ui/tokens` (`brandInfo`, `defaultBrand`), so one can be added, renamed or removed. `pnpm brand` makes one from a color, or from the file of a whole brand guide. What may differ between brands is checked in `packages/tokens/plugin.mjs`.

### Shape and depth

- **Corners:** `radius.control` for things you press or type in, and messages. `radius.surface` for things that hold others. `radius.item` for rows in a popup. `radius.mark` for tiny marks. `radius.round` for pills. A shape inside another never has the larger corner.
- **Depth:** `shadow.sm` for what rests on the page, `shadow.md` for menus, popovers, tooltips and toasts, `shadow.lg` for dialogs. Nothing else casts a shadow.
- **What stands over what:** `zIndex.sticky`, `header`, `dialog` and `toast`. Only between the parts of one component is it a number, 1 or 2.
- **Edges:** white or tinted surfaces get a 1px border, so they hold up on any background. `border.default` for surfaces, `border.strong` for quiet buttons, `border.control` for inputs, and the matching `border.*Subtle` for tinted messages.

### Color and type

- One solid `primary` button per view. The others are `secondary` or `ghost`. Anything that deletes is `danger`, on rows too. Don't add a quieter danger. Only a brand can make all of them quiet, when it is red itself (`looks` in `scripts/brand/brand-colors.mjs`).
- Color means something: a tone goes on the icon, edge and background. Longer text stays `fg.default` or `fg.muted`.
- Check anything placed on a tinted background. A grey fill turns muddy there; `bg.control` with a border doesn't.
- Line heights are whole steps of 4px, so text of any size keeps one rhythm. `Text` and `Heading` do this. In a component, text that sets its own size uses `onGrid`, and the one line of a control `oneLine`, both from `packages/styles/src/layered.ts`.
- Text sizes are steps of 1.125 from 16px, rounded down to 2px, and to 4px from `headline` up. They are named by role, not by size: `fontSize.headline`, `titleLarge`, `title`, `titleSmall`, `bodyLarge`, `body` and `label`. `displayLarge`, `display` and `displaySmall` are for marketing pages, never for an app's own titles. The `size` of `Text`, `Heading` and `List` uses the same words.
- Titles use `font.heading` with `fontWeight.heading`, labels and titles `fontWeight.bold`. Show rank with size and space before weight.
- Numbers in columns line up: `fontVariantNumeric: "tabular-nums"`, aligned to the end.

### Alignment

- Icons and marks center on the first line of text, not on the whole block, and on its letters, not its box. Most letters are small ones, with their middle below that of the line, so what stands beside text takes `besideText`, from `packages/styles/src/layered.ts`. It ends up 0.25 to 1.25px below the middle of the capitals, which the story "Middles" measures. An icon alone in its own square stays in the middle of that.
- Letters and words alone in a shape center by the height of their capitals: a button, a tab, a badge, a tag, an avatar. Use `centeredText`, or `groupText`, from `packages/react/src/groupText.tsx`, when an icon may stand beside them. A plain line of text there looks up to 3px too low, and halfway to the small letters looks up to 1.5px too high. Where something covers a part of the shape, they stand halfway between its middle and that of what still shows: in either one they look off to a side.
- Every icon comes from `@parfait-ui/icons`, never an `<svg>` in a component or example. "Foundations/Icons" in Storybook says how to add one.
- Text beside a button shares its baseline.
- Icon-only controls are square. Controls in one row share a height.
- A box for something always short, such as a time or a code, is as wide as that, not as the form.
- Content lines up with what is above and below it: the first and last rows of a list add no extra space at the edges.

### States

Design all that apply: rest, hover, pressed, keyboard focus, selected, disabled, read-only, loading, error, empty, and very long text. "Foundations/States" in Storybook says when each is needed, which wins, and the token of each step.

- Everything people press has a hovered and a pressed look, at rest and when picked. Each step has a token with its own name: never use `…Hovered` for pressed.
- What stands on something that fills with grey gets `onFill`, from `packages/styles/src/layered.ts`, or a neutral badge disappears in it. On a tint of the brand it gets `onTint`. Try both badges in it, in dark mode too.
- A control made of an input and buttons is one frame (`fieldInput` with `fieldGroup`), with bare parts inside.
- Something that opens never covers an error the person needs to read. So inputs open on typing or pressing, not on focus.
- A button that opens a menu or a list of links ends in a down arrow, `buttonArrow`, which turns over while that is open. `Button` adds it by itself in a `Menu`, so never draw one. Every other arrow that opens a list or a section takes `turnsOver`. An icon alone and three dots have none, and neither has a button that opens a dialog or a popover.
- Focus is one 2px `border.focus` ring. On inputs it covers the border, so there is never a double line.
- Read-only is `bg.subtle` with sharp text, and no accent, placeholder or button that would do nothing. Every input takes `isReadOnly`: the value can be reached, read and copied, a form still sends it, and it is never required or checked against limits. Spread `readOnly(props)` from `packages/react/src/shared.ts` on its outer part.
- Everything people press can be pressed over at least 24px in both directions. Where it looks smaller, an empty `::after` reaches further.
- Disabled is `opacity.disabled`, once: what stands in something disabled doesn't fade again. Loading keeps the component's size.
- Motion takes a `duration` by purpose (`popup`, `state`, `move`) and `easing.standard`: write `eases("state", "color")`, from `packages/styles/src/layered.ts`. Only what never ends, such as `Spinner`, has a time of its own. It stops for people who ask for less motion.

## One component does the job

People and agents write one component with props. Placing its parts by hand is a last resort.

- **Everything common is a prop on the component itself.** `<Select label="Role" options={…} />`, not five nested parts. It places its parts, with the right order and space.
- **The same words everywhere:** `label`, `description`, `errorMessage` for an input. `options` for what people pick, each with a `value` and a `label`. `items` for a list of links, actions, tabs or sections. `trigger` for the button that opens it. `title` and `actions` for its heading and its buttons. `columns` and `rows` for a table. `children` is only for free content, such as the text of a dialog.
- **Parts exist for what props can't do**, such as a face in an option. Given as `children`, they replace what the props would have made. `composition.lastResort` in the metadata says what they are for. If people need them often, add a prop.
- **Everything takes a `data-testid`**, on its outer element, or on what opens. Extend `TestId` or `HtmlProps`, from `packages/react/src/shared.ts`, and pass it on. `pnpm build` stops at one that has none. Only `Provider` and the `.Trigger` parts, which draw nothing, are without.
- Examples, stories and docs use the props. Only "Foundations/Composition" shows parts by hand. `packages/react/tests/ready.test.mjs` checks all this.

## Naming props

- **A prop says what it changes.** Never `variant`, `kind`, `mode` or another word that would fit any prop: whoever reads `variant="ghost"` learns nothing. Its values say what they are for or how they look.
- Use the same word for the same thing: `appearance` (how much a control or row stands out), `tone` (what a color means: `neutral`, `accent`, `info`, `success`, `warning`, `danger`), `size`, `placement`, `orientation`, `direction`, `shape`. Add a word only when none of these is true.
- `Button` has `danger` as an `appearance`, because it takes the place of `primary`. In a menu it is a `tone`.

## Decisions

- Read `packages/react/decisions.json` before changing how something works. A new choice that others would question gets an entry there, with its price and what was not chosen.
- No history. Nothing is published yet, so rename and remove freely, and never write what something was called or how it worked before: not in the docs, the metadata or a comment. Only decisions are kept.
- No other design system is named: not in the docs, the metadata, the decisions or a comment. Only "Foundations/Strict or open" names some, to compare them, each with a link to its own docs that says so. Research as many as you like, then write the reason in our own words: what goes wrong without it. Standards such as WCAG, and the tools we build with, can be named.
- "Foundations/Architecture" in Storybook says how the layers fit together. Update it when a layer, a package or what one of them decides changes.
- When two sources disagree, "For AI agents" in Storybook says which is right.

## Finishing a component

1. Put it in the group it belongs to in `packages/react/groups.json`, and use that group in its story's `title` ("Inputs/Button"). Everything about it is in one folder, named as it is: `packages/react/src/<Name>/` has its code, its metadata, its stories, its tests and, in `examples/`, the code that people and agents copy. What several components share is beside those folders. Import a file, never a folder, and add no `index.ts` but the one of the library. A story for each main choice and state goes in `<Name>.doc.stories.tsx`, named by what it is ("Danger", "WithDescription"), never "Basic". Everything in it shows on the docs page and stays out of the sidebar. `<Name>.stories.tsx` is what the sidebar has: the `Playground`, then one `grouped()` story for each group in the metadata ("Appearance", "Size", "State"), which shows its examples together under a header each. A page has only one `Sidebar`, `Breadcrumbs` or `Pagination`, so theirs aren't grouped: the `.doc` file has `tags: ["alone"]`, and each example shows in the sidebar by itself. Both files have the same `title`. Examples never stretch over the page: `apps/storybook/utils/widths.ts` says how wide they are for each component, so their code stays free of it. The first story is `Playground`, from `playground()` in `apps/storybook/utils/playground.tsx`: every prop gets a control by itself, so give it starting values, the text of its parts, and a hint (`needs`, `tries`) for what only shows in some state. Show it with real neighbours too: in a card, next to a button, with long text. The checks only see what has a story.
2. Write `<Name>.metadata.ts` beside it, starting from the closest component's: when to use it and when not, when to use each choice and state (`examples`, one for each story, grouped under what differs between them: "Appearance", "Size", "State"), what to avoid and what to do instead, what each choice of a prop is for (`variants`), what goes in it and what never does (`composition.slots`, `never`), its W3C pattern, its parts and what they are a last resort for, keys, the words people search with (`keywords`), and its synonyms, which are the other names people know it by, and React Aria's (`aliases`). Its docs page and what agents read are made from it. Say only what code can't, and only what you have seen to be true: try each key. While Storybook runs, its page follows each save, and the terminal says what is missing. `pnpm build` stops at the same mistakes.
3. Run `pnpm photos <name>` and look at every picture it lists. Fix what looks off at the token or component, never in the example. Tests passing doesn't replace this step.
4. Run `pnpm a11y <name>`. It checks every story as Storybook's Accessibility panel does, in light and dark, closed and open. Fix the component, or the example. Don't turn off a rule.
5. Write unit tests in `<Name>.test.tsx`: what it gives back, its keys, its name for screen readers, its limits. Find things as people do, by role and name, never by class. What several components do the same is written once, in `packages/react/tests`, and each one's test calls it: a new input calls `testInput`.
6. Run `pnpm coverage`. It makes one report for the unit tests and one for the component tests, which are the stories. Look at the lines of your component that are red in both, and test the ones that do something for people. What needs real sizes, such as scrolling or where a popup opens, is a story with steps in `<Name>.steps.stories.tsx`. One about several components goes in `apps/storybook/stories`.
7. Run `pnpm test`, which runs the unit tests, every story, and the accessibility of all of them. If a check fails, fix the component, not the check. With Storybook open, its MCP server runs single stories (`test-run`).

`e2e/polish.spec.ts` measures every story, so new ones are covered by themselves. It is part of `pnpm test:browser`, with the other checks of whole pages. `polish.test.mjs` and `architecture.test.mjs`, in `packages/styles/tests`, read the styles.
