# @parfait-ui/eslint-plugin

Lint rules for apps built with Parfait UI. They find raw colors, plain HTML controls, restyled components, changes to the theme and text that is hard to read, and say how to fix them. They warn, and an app can make each one an error.

In `.oxlintrc.json`:

```json
{ "extends": ["./node_modules/@parfait-ui/eslint-plugin/oxlint.json"] }
```

Or in `eslint.config.js`, here with TypeScript:

```js
import { recommended } from "@parfait-ui/eslint-plugin";
import tseslint from "typescript-eslint";

export default [tseslint.configs.base, recommended];
```

Install it with the same version as `@parfait-ui/react`. "Getting started/Installation" in our Storybook has the rest.
