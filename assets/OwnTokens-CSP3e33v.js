import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,E as n,T as r,Xr as i,k as a}from"./iframe-PVF-oZyb.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(r,{title:`Product patterns/Your own tokens`}),`
`,c.jsx(n.h1,{id:`your-own-tokens`,children:`Your own tokens`}),`
`,c.jsx(n.p,{children:`When a pattern in your product needs a color or a size that no token names, give it a token of your own. You can add new names, and never change ours: a brand looks the same in every product.`}),`
`,c.jsxs(n.p,{children:[`First look for a purpose that fits in `,c.jsx(n.a,{href:`?path=/docs/foundations-color--docs`,children:`Color`}),` and `,c.jsx(n.a,{href:`?path=/docs/foundations-spacing--docs`,children:`Spacing`}),`. A warning is `,c.jsx(n.code,{children:`bg.warningSubtle`}),`, whatever the pattern is called. Your own is for a meaning that only your product has, such as a night shift.`]}),`
`,c.jsx(n.h2,{id:`set-your-prefix-once`,children:`Set your prefix once`}),`
`,c.jsx(n.p,{children:`Every token of an app starts with the same word, so two apps on one page never mix up their colors. Take the name of the product, in small letters:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-tsx`,children:`// src/tokens.ts
import { createTokens } from "@parfait-ui/react/tokens";

export const { defineTokens, TokenStyles } = createTokens({ prefix: "orders" });
`})}),`
`,c.jsxs(n.p,{children:[`There is no default, and `,c.jsx(n.code,{children:`parfait`}),` is taken. Every pattern of the app uses this `,c.jsx(n.code,{children:`defineTokens`}),`.`]}),`
`,c.jsx(n.h2,{id:`name-what-it-is-for`,children:`Name what it is for`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-tsx`,children:`// src/planner/planner.tokens.ts
import { core, palette, scale } from "@parfait-ui/react/tokens";
import { defineTokens } from "../tokens";

export const planner = defineTokens("planner", {
  bg: {
    nightShift: { light: palette.blue50, dark: palette.blue900 },
    nightShiftHovered: { light: palette.blue100, dark: palette.blue800 },
    dayShift: core.bg.subtle,
  },
  fg: {
    nightShift: { light: palette.blue700, dark: palette.blue300 },
    dayShift: core.fg.default,
  },
  size: { row: scale[11], between: core.gap.content },
});
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`palette`})}),` has every hue from 0 to 900. `,c.jsx(n.a,{href:`?path=/docs/foundations-tokens--docs`,children:`Tokens`}),` says how its numbers work. This file is the only place for it.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Light and dark go together.`}),` One without the other is an error.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`core`})}),` has the tokens of the system, for when yours means the same as one of ours.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`A size`}),` is a step of `,c.jsx(n.code,{children:`scale`}),`, or a `,c.jsx(n.code,{children:`gap`}),` or `,c.jsx(n.code,{children:`inset`}),` of `,c.jsx(n.code,{children:`core`}),`. Only those of `,c.jsx(n.code,{children:`core`}),` follow the density.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Names follow ours:`}),` what it is for, then the state. `,c.jsx(n.a,{href:`?path=/docs/foundations-tokens--docs`,children:`Tokens`}),` has the words.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`accent`}),` and `,c.jsx(n.code,{children:`gray`}),` change with the brand. Take one of them for what should follow it. A brand can also have a red, yellow, green and blue of its own, and they stay that hue.`]}),`
`,c.jsx(n.h2,{id:`use-it`,children:`Use it`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-tsx`,children:`<Box bg={planner.bg.nightShift} color={planner.fg.nightShift} padding={4}>Night shift</Box>
<div style={{ background: planner.bg.nightShift, minHeight: planner.size.row }} />
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`Box`}),`, `,c.jsx(n.code,{children:`Stack`}),`, `,c.jsx(n.code,{children:`Grid`}),` and `,c.jsx(n.code,{children:`Card`}),` take one as `,c.jsx(n.code,{children:`bg`}),`, `,c.jsx(n.code,{children:`color`}),` and `,c.jsx(n.code,{children:`border`}),`, also in `,c.jsx(n.code,{children:`_hover`}),` and the other states, and `,c.jsx(n.code,{children:`Text`}),` and `,c.jsx(n.code,{children:`List`}),` as `,c.jsx(n.code,{children:`color`}),`. No other component does: a `,c.jsx(n.code,{children:`Button`}),` in a color of your own would mean something else in every product.`]}),`
`,c.jsxs(n.p,{children:[`A CSS file needs them as variables. Put `,c.jsx(n.code,{children:`TokenStyles`}),` in the pattern, and the names are there: app, pattern, purpose.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-tsx`,children:`<TokenStyles of={planner} />
`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-css`,children:`.shift:hover {
  background: var(--orders-planner-bg-night-shift-hovered);
}
`})}),`
`,c.jsx(n.h2,{id:`write-styles-of-your-own`,children:`Write styles of your own`}),`
`,c.jsxs(n.p,{children:[`A pattern often needs CSS that our components don't have. `,c.jsx(n.code,{children:`core`}),` has every token by purpose: colors, space, sizes, corners, shadows, text, motion and `,c.jsx(n.code,{children:`zIndex`}),`. Each is plain CSS, so it works in `,c.jsx(n.code,{children:`style`}),` and in any library that writes CSS in code.`]}),`
`,c.jsxs(n.p,{children:[`Our components need no styling plugin, so we don't hand one on. If your app wants recipes, install `,c.jsx(n.a,{href:`https://vanilla-extract.style`,rel:`nofollow`,children:`vanilla-extract`}),` and its plugin yourself, and take the values from `,c.jsx(n.code,{children:`core`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`// src/planner/shift.css.ts
import { recipe } from "@vanilla-extract/recipes";
import { core } from "@parfait-ui/react/tokens";
import { planner } from "./planner.tokens";

export const shift = recipe({
  base: {
    padding: core.inset.panel,
    borderRadius: core.radius.surface,
    fontSize: core.fontSize.label,
    transition: \`background-color \${core.duration.state} \${core.easing.standard}\`,
  },
  variants: {
    time: {
      day: { backgroundColor: core.bg.subtle },
      night: { backgroundColor: planner.bg.nightShift },
    },
  },
});
`})}),`
`,c.jsxs(n.p,{children:[`Use it for what your product adds, never to build a second button or input. In a CSS file, the same tokens are variables, such as `,c.jsx(n.code,{children:`--parfait-radius-surface`}),`.`]}),`
`,c.jsx(n.h2,{id:`text-has-to-stay-readable`,children:`Text has to stay readable`}),`
`,c.jsxs(n.p,{children:[`The lint rule `,c.jsx(n.code,{children:`readable-tokens`}),` measures it while you write, in light and dark and in every brand. Each needs 4.5 to 1, as `,c.jsx(n.a,{href:`?path=/docs/foundations-color--docs`,children:`Color`}),` says. It knows what belongs together by the names:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`The same name:`}),` `,c.jsx(n.code,{children:`fg.nightShift`}),` is the text on `,c.jsx(n.code,{children:`bg.nightShift`}),`, and on its `,c.jsx(n.code,{children:`Hovered`}),` and `,c.jsx(n.code,{children:`Pressed`}),` looks, unless those have a text color of their own.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`on`}),` and the name:`]}),` `,c.jsx(n.code,{children:`fg.onNightShift`}),` is the text on a solid `,c.jsx(n.code,{children:`bg.nightShift`}),`. Then `,c.jsx(n.code,{children:`fg.nightShift`}),` is text in that color on the page.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`No fill with that name:`}),` the text is measured on the page and on a card.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`A fill without a text color of the same name isn't measured. So always name one, even when it is just `,c.jsx(n.code,{children:`core.fg.default`}),`.`]}),`
`,c.jsx(n.p,{children:`These pairs have enough contrast in every hue and brand:`}),`
`,c.jsxs(n.table,{children:[c.jsx(n.thead,{children:c.jsxs(n.tr,{children:[c.jsx(n.th,{children:`Mode`}),c.jsx(n.th,{children:`Text`}),c.jsx(n.th,{children:`Fills`})]})}),c.jsxs(n.tbody,{children:[c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`Light`}),c.jsx(n.td,{children:`700`}),c.jsx(n.td,{children:`50, 100`})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`Light, with a pressed look`}),c.jsx(n.td,{children:`800`}),c.jsx(n.td,{children:`50, 100, 200`})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`Dark`}),c.jsx(n.td,{children:`300`}),c.jsx(n.td,{children:`900`})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`Dark, with a hovered look`}),c.jsx(n.td,{children:`200`}),c.jsx(n.td,{children:`900, 800`})]})]})]}),`
`,c.jsx(n.h2,{id:`what-you-cant-change`,children:`What you can't change`}),`
`,c.jsxs(n.table,{children:[c.jsx(n.thead,{children:c.jsxs(n.tr,{children:[c.jsx(n.th,{children:`To have`}),c.jsx(n.th,{children:`Do this`})]})}),c.jsxs(n.tbody,{children:[c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`Another color for the main button, or for a whole brand`}),c.jsxs(n.td,{children:[`Propose a brand. `,c.jsx(n.a,{href:`?path=/docs/governance-contributing--docs`,children:`Contributing`}),` says how`]})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`Other corners, shadows or fonts`}),c.jsx(n.td,{children:`Use ours. They make two products look like one company`})]}),c.jsxs(n.tr,{children:[c.jsxs(n.td,{children:[`Another value for a `,c.jsx(n.code,{children:`--parfait-`}),` variable`]}),c.jsxs(n.td,{children:[`Nothing. Those stay as they are, in CSS, in `,c.jsx(n.code,{children:`style`}),` and on part of a page`]})]})]})]}),`
`,c.jsxs(n.p,{children:[`For the whole page, such a change does nothing: ours are `,c.jsx(n.code,{children:`!important`}),`, in a layer that comes before your CSS. Around one part of a page it would work, so two checks find it. The lint rule `,c.jsx(n.code,{children:`no-theme-changes`}),` reads your code, and this command your CSS files:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-sh`,children:`pnpm exec parfait-css src
`})}),`
`,c.jsx(n.h2,{id:`when-the-pattern-moves-into-the-system`,children:`When the pattern moves into the system`}),`
`,c.jsx(n.p,{children:`Its tokens are looked at one by one. Each becomes a token that is already here, or a new one. The system never takes in a token without its component: a name that only one product uses is one more for everybody to choose between.`}),`
`,c.jsxs(n.p,{children:[`To give the pattern to another product first, see `,c.jsx(n.a,{href:`?path=/docs/product-patterns-share-between-products--docs`,children:`Share between products`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=i(),a(),n()})))()}l();export{s as default};