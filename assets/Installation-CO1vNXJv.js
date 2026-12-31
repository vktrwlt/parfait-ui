import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,E as n,T as r,Xr as i,k as a}from"./iframe-PVF-oZyb.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(r,{title:`Getting started/Installation`}),`
`,c.jsx(n.h1,{id:`installation`,children:`Installation`}),`
`,c.jsxs(n.p,{children:[`How a product team uses the system in the app it is building. The app stays in its own code, and installs one published package, `,c.jsx(n.code,{children:`@parfait-ui/react`}),`, with components, styles and types in it. `,c.jsx(n.a,{href:`?path=/docs/foundations-icons--docs`,children:`Icons`}),` are a second one, `,c.jsx(n.code,{children:`@parfait-ui/icons`}),`. Two more help while building: the `,c.jsx(n.a,{href:`#catch-mistakes-while-typing`,children:`lint rules`}),`, and a `,c.jsx(n.a,{href:`?path=/docs/getting-started-for-ai-agents--docs`,children:`lookup server for AI agents`}),`. All have the same version.`]}),`
`,c.jsx(n.h2,{id:`what-it-needs`,children:`What it needs`}),`
`,c.jsxs(n.table,{children:[c.jsx(n.thead,{children:c.jsxs(n.tr,{children:[c.jsx(n.th,{children:`What`}),c.jsx(n.th,{children:`From version`})]})}),c.jsxs(n.tbody,{children:[c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`React`}),c.jsx(n.td,{children:`19`})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`Chrome and Edge`}),c.jsx(n.td,{children:`123`})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`Firefox`}),c.jsx(n.td,{children:`121`})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`Safari, including on iPhone`}),c.jsx(n.td,{children:`17.5`})]})]})]}),`
`,c.jsx(n.p,{children:`It needs no styling plugin. In an older browser, colors are missing, because one value holds both light and dark mode. Some build tools rewrite that value for older browsers. If people still use your app in one, try the finished app there before you decide.`}),`
`,c.jsx(n.h2,{id:`add-the-package`,children:`Add the package`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-sh`,children:`npm install @parfait-ui/react @parfait-ui/icons
`})}),`
`,c.jsxs(n.p,{children:[`If your company has a private registry, the app needs one line in `,c.jsx(n.code,{children:`.npmrc`}),` first, with the address of that registry:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ini`,children:`@parfait-ui:registry=https://npm.example.com
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Not built yet:`}),` the packages aren't published. Until they are, the core team can `,c.jsx(n.a,{href:`?path=/docs/governance-work-on-the-system--docs`,children:`give you files to install`}),`.`]}),`
`,c.jsx(n.h2,{id:`add-the-provider`,children:`Add the Provider`}),`
`,c.jsxs(n.p,{children:[`Load the styles once, and put one `,c.jsx(n.code,{children:`Provider`}),` around the whole app. It sets light or dark mode, the brand, how much space components have, and the language:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-tsx`,children:`import "@parfait-ui/react/styles.css";
import { Provider, Toaster } from "@parfait-ui/react";

<Provider defaultTheme="system" defaultDensity="normal">
  <App />
  <Toaster />
</Provider>
`})}),`
`,c.jsx(n.p,{children:`The page also needs this line, or phones show the desktop layout:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<meta name="viewport" content="width=device-width, initial-scale=1">
`})}),`
`,c.jsxs(n.p,{children:[`The styles set the page's background, text color and font, and remove the margin around the page. `,c.jsx(n.a,{href:`?path=/docs/foundations-themes-and-density--docs`,children:`Themes and density`}),` has the brands, and a switch for people.`]}),`
`,c.jsx(n.h3,{id:`keep-dialogs-on-top`,children:`Keep dialogs on top`}),`
`,c.jsx(n.p,{children:`Put this in the app's CSS, with the element that React renders into:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-css`,children:`#root { isolation: isolate; }
`})}),`
`,c.jsxs(n.p,{children:[`Dialogs, menus and messages are placed outside of it. So nothing in the app covers them, however high the `,c.jsx(n.code,{children:`z-index`}),` of an old style or another library is. For your own sticky header, `,c.jsx(n.a,{href:`?path=/docs/foundations-shape-and-depth--docs`,children:`Shape and depth`}),` has names.`]}),`
`,c.jsx(n.h3,{id:`if-the-app-already-has-styles`,children:`If the app already has styles`}),`
`,c.jsxs(n.p,{children:[`An app's own CSS wins over ours, so an old rule such as `,c.jsx(n.code,{children:`button { padding: 0 }`}),` would restyle every `,c.jsx(n.code,{children:`Button`}),`. Put the old files in a layer, and name that layer before ours. This has to be the first CSS that the app loads:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-css`,children:`/* app.css */
@layer legacy, parfait;
@import "./old.css" layer(legacy);
`})}),`
`,c.jsxs(n.p,{children:[`Take `,c.jsx(n.code,{children:`!important`}),` out of old rules for buttons, inputs, links and headings, because that still wins. Then change a whole screen at a time: two kinds of buttons on one page look like a mistake.`]}),`
`,c.jsx(n.h2,{id:`use-a-component`,children:`Use a component`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-tsx`,children:`import { Button, Dialog, Field } from "@parfait-ui/react";

<Dialog
  trigger={<Button>Rename</Button>}
  title="Rename project"
  onSubmit={save}
  actions={<>
    <Button appearance="ghost" slot="close">Cancel</Button>
    <Button type="submit">Save</Button>
  </>}
>
  <Field label="Name" name="name" isRequired />
</Dialog>
`})}),`
`,c.jsx(n.p,{children:`A page that uses only a few can load each by itself, which starts faster while you work on it:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-tsx`,children:`import { Button } from "@parfait-ui/react/button";
import { DatePicker } from "@parfait-ui/react/date-picker";
`})}),`
`,c.jsx(n.p,{children:`Pick one way for the whole app. The finished app is the same size either way.`}),`
`,c.jsx(n.p,{children:`Four things that are the same everywhere:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`One component does the whole job. Text goes in props such as `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`title`}),` and `,c.jsx(n.code,{children:`description`}),`, choices in `,c.jsx(n.code,{children:`options`}),`, and lists in `,c.jsx(n.code,{children:`items`}),`. Parts such as `,c.jsx(n.code,{children:`Dialog.Title`}),` are a last resort, and each component's page says when you need them.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`onChange`}),`, `,c.jsx(n.code,{children:`isRequired`}),` and `,c.jsx(n.code,{children:`isInvalid`}),` go on the component itself. `,c.jsx(n.code,{children:`onChange`}),` receives the value, not an event.`]}),`
`,c.jsxs(n.li,{children:[`States start with `,c.jsx(n.code,{children:`is`}),`: `,c.jsx(n.code,{children:`isDisabled`}),`, `,c.jsx(n.code,{children:`isPending`}),`, `,c.jsx(n.code,{children:`isSelected`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Buttons use `,c.jsx(n.code,{children:`onPress`}),`, not `,c.jsx(n.code,{children:`onClick`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`the-first-moment`,children:`The first moment`}),`
`,c.jsxs(n.p,{children:[`Set the mode, brand and density on the `,c.jsx(n.code,{children:`Provider`}),` only. When a server renders the page, they are right from the first moment, before any code has run.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`<html>`}),` needs just the language, and `,c.jsx(n.code,{children:`dir="rtl"`}),` when it reads from right to left. Give `,c.jsx(n.code,{children:`Provider`}),` the same `,c.jsx(n.code,{children:`locale`}),`, because a server doesn't know what people have set on their device. In Next.js, this is `,c.jsx(n.code,{children:`app/layout.tsx`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-tsx`,children:`import "@parfait-ui/react/styles.css";
import { Provider, Toaster } from "@parfait-ui/react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Provider locale="en" brand="kiwi">
          {children}
          <Toaster />
        </Provider>
      </body>
    </html>
  );
}
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`A mode that people choose`}),` is best kept in a cookie. Read it on the server, and give it to `,c.jsx(n.code,{children:`Provider`}),` as `,c.jsx(n.code,{children:`defaultTheme`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`A file that passes a function,`}),` such as `,c.jsx(n.code,{children:`onPress`}),`, starts with `,c.jsx(n.code,{children:`"use client"`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An app without a server`}),` shows an empty page until it has started. When `,c.jsx(n.code,{children:`Provider`}),` has `,c.jsx(n.code,{children:`defaultTheme="dark"`}),`, put `,c.jsx(n.code,{children:`data-theme="dark"`}),` on `,c.jsx(n.code,{children:`<html>`}),` as well, or that empty page is white.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`languages`,children:`Languages`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dates, numbers and the first day of the week`}),` follow `,c.jsx(n.code,{children:`locale`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`From right to left,`}),` everything is mirrored with `,c.jsx(n.code,{children:`dir="rtl"`}),`: layouts, arrows and arrow keys.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Your words are yours.`}),` Labels, messages and the names of buttons are props, so they come from the app's own translations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Longer words fit.`}),` Buttons and tabs grow with their text, so don't give them a width.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Not built yet:`}),` some words inside components are only in English, such as "Next month" in `,c.jsx(n.code,{children:`Calendar`}),`, "Next page" in `,c.jsx(n.code,{children:`Pagination`}),`, "Close" on a toast and "3 selected" in `,c.jsx(n.code,{children:`DataTable`}),`. An app in another language shows them, or a screen reader says them, in English.`]}),`
`,c.jsx(n.h2,{id:`find-a-component-in-a-test`,children:`Find a component in a test`}),`
`,c.jsx(n.p,{children:`Look for it as people do, by its role and name. That also proves that a screen reader can find it:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-tsx`,children:`screen.getByRole("button", { name: "Save" });
`})}),`
`,c.jsxs(n.p,{children:[`When two things have the same role and name, or something has no role, give it a `,c.jsx(n.code,{children:`data-testid`}),`. Every component takes one:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-tsx`,children:`<Card data-testid="plan-pro">…</Card>

screen.getByTestId("plan-pro");
`})}),`
`,c.jsxs(n.p,{children:[`It goes on the component's outer element. An input's is around its label, box and messages, so look inside it for the box. For what opens, such as a `,c.jsx(n.code,{children:`Dialog`}),` or a `,c.jsx(n.code,{children:`Menu`}),`, it is on the window or the list, not on the `,c.jsx(n.code,{children:`trigger`}),`: give that one its own. `,c.jsx(n.code,{children:`Provider`}),` has none, because it draws nothing. Classes and `,c.jsx(n.code,{children:`data-slot`}),` can change, so don't look for those.`]}),`
`,c.jsx(n.h2,{id:`catch-mistakes-while-typing`,children:`Catch mistakes while typing`}),`
`,c.jsx(n.p,{children:`The lint rules find raw colors, plain HTML controls, restyled components, changes to the theme and text that is hard to read, and say how to fix them. They work in ESLint 9 and later, and in oxlint.`}),`
`,c.jsxs(n.p,{children:[`Install them with the same version as `,c.jsx(n.code,{children:`@parfait-ui/react`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-sh`,children:`npm install --save-dev @parfait-ui/eslint-plugin
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`With oxlint,`}),` add this to `,c.jsx(n.code,{children:`.oxlintrc.json`}),`. A new Vite app has that file already:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "extends": ["./node_modules/@parfait-ui/eslint-plugin/oxlint.json"]
}
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`With ESLint,`}),` add `,c.jsx(n.code,{children:`recommended`}),` to `,c.jsx(n.code,{children:`eslint.config.js`}),`. For TypeScript it needs a parser from `,c.jsx(n.code,{children:`typescript-eslint`}),`. Without TypeScript, leave out both of its parts:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-js`,children:`import { recommended } from "@parfait-ui/eslint-plugin";
import tseslint from "typescript-eslint";

export default [tseslint.configs.base, recommended];
`})}),`
`,c.jsx(n.p,{children:`With TypeScript 7, use oxlint: ESLint's TypeScript parser doesn't support that version yet.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`The rules warn, and stop nothing,`}),` so an app with old code can start today. When your code follows a rule, make it an error, and it stays that way. In `,c.jsx(n.code,{children:`.oxlintrc.json`}),` that goes beside `,c.jsx(n.code,{children:`extends`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`"rules": { "parfait/no-raw-colors": "error" }
`})}),`
`,c.jsxs(n.p,{children:[`In `,c.jsx(n.code,{children:`eslint.config.js`}),` it goes after `,c.jsx(n.code,{children:`recommended`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-js`,children:`export default [tseslint.configs.base, recommended, { rules: { "parfait/no-raw-colors": "error" } }];
`})}),`
`,c.jsxs(n.p,{children:[`Until then, `,c.jsx(n.code,{children:`--max-warnings`}),` with the number you have today, in ESLint or oxlint, stops new ones from coming in.`]}),`
`,c.jsxs(n.p,{children:[`The rules read code, not CSS files. For those, `,c.jsx(n.code,{children:`parfait-css`}),` finds what changes the theme: `,c.jsx(n.a,{href:`?path=/docs/product-patterns-your-own-tokens--docs`,children:`Your own tokens`}),` has the command, and what to do instead.`]}),`
`,c.jsx(n.h2,{id:`try-something-out`,children:`Try something out`}),`
`,c.jsx(n.p,{children:`Sometimes you need to see an idea before you can propose it, or find out where a style comes from. Nothing stops you:`}),`
`,c.jsxs(n.table,{children:[c.jsx(n.thead,{children:c.jsxs(n.tr,{children:[c.jsx(n.th,{children:`To`}),c.jsx(n.th,{children:`Do this`})]})}),c.jsxs(n.tbody,{children:[c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`Try another look on one component`}),c.jsxs(n.td,{children:[`Give it a `,c.jsx(n.code,{children:`style`}),`, or a `,c.jsx(n.code,{children:`className`}),` with your own CSS. Both win over ours, without `,c.jsx(n.code,{children:`!important`})]})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`Find where a style comes from`}),c.jsxs(n.td,{children:[`Look in the browser's tools: ours are in the layers that start with `,c.jsx(n.code,{children:`parfait`}),`, and your own CSS is in none`]})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`Try a new prop`}),c.jsx(n.td,{children:`Wrap our component in one of your own, as below`})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`Try another color or size for a meaning of your own`}),c.jsx(n.td,{children:c.jsx(n.a,{href:`?path=/docs/product-patterns-your-own-tokens--docs`,children:`Your own tokens`})})]})]})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-tsx`,children:`import { Button, type ButtonProps } from "@parfait-ui/react";

/** Trial: does a green button help people see that an order is done? */
export function TrialButton({ isSuccess, ...props }: ButtonProps & { isSuccess?: boolean }) {
  return <Button {...props} className={isSuccess ? "trial-success" : undefined} />;
}
`})}),`
`,c.jsxs(n.p,{children:[`The idea is in one file, so it is easy to take out. The lint rules warn about `,c.jsx(n.code,{children:`style`}),`, but don't see a `,c.jsx(n.code,{children:`className`}),`, so start its name with `,c.jsx(n.code,{children:`trial`}),` and you can find them all.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`A trial ends.`}),` A look that you changed yourself doesn't follow the next version, a brand or dark mode. So take it out, or `,c.jsx(n.a,{href:`?path=/docs/governance-contributing--docs`,children:`propose it`}),` with what you learned.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=i(),a(),n()})))()}l();export{s as default};