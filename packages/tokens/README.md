# @parfait-ui/tokens

Every design value of Parfait UI: colors, spacing, sizes, corners, shadows, text and motion. Each has a name that says what it is for, such as `bg.primary`, and no value is written anywhere else.

It is only used inside this project, and never published. `packages/styles` builds the look of the components from it, and apps get the result with `@parfait-ui/react`.

## What is in it

| File in `src` | Has |
|---|---|
| `primitive.tokens.json` | Raw values that all brands share, such as `red600` and `space.4` |
| `brand/` | The greys and main color of each brand, and what else it changes |
| `theme/` | Colors and shadows by purpose, in light and in dark |
| `density/` | Spacing and sizes by purpose, in compact, normal and comfortable |
| `semantic.tokens.json` | What is the same everywhere: fonts, text sizes, corners by purpose, motion |
| `component.tokens.json` | What a brand may change on one component alone |
| `tokens.resolver.json` | How these files go together |

`pnpm build` checks them, and makes the CSS variables and the TypeScript types in `dist`. Change the files in `src`, never those in `dist`.

## How names are made

A name goes from general to specific, and leaves out what it doesn't need.

| Tier | Order | Example | Who uses it |
|---|---|---|---|
| Primitive | hue, step | `accent600` | Only the token files |
| Semantic | property, purpose, state | `bg.primaryHovered` | Components and apps. Start here |
| Component | component, property, part, state | `button.bgPrimaryHovered` | That one component |

- **Say what it is for, not what it looks like:** `bg.danger`, not `bg.red`.
- **Put the state last:** `bg.dangerSubtlePressed`, not `bg.pressedDangerSubtle`.
- **In CSS** the same name is `--parfait-bg-primary-hovered`.

"Foundations/Tokens" in our Storybook has every word that a name can use, the steps to name a new one, and a list of all tokens. "Foundations/Architecture" says when to add one, and to which file.
