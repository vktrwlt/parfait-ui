import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as l,E as n,T as s,Xr as i,k as a,n as o,r}from"./iframe-PVF-oZyb.js";import{r as c,t}from"./Provider.doc.stories-BjVcnYLf.js";import{n as u,r as d,t as f}from"./Themes.stories-C_0QUzL9.js";function p(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...l(),...e.components};return h.jsxs(h.Fragment,{children:[h.jsx(s,{of:u}),`
`,h.jsx(n.h1,{id:`themes-and-density`,children:`Themes and density`}),`
`,h.jsxs(n.p,{children:[`One `,h.jsx(n.code,{children:`Provider`}),` around the app sets light or dark mode, the brand, and how much space components have. The buttons at the top of this window do the same for these pages.`]}),`
`,h.jsx(n.h2,{id:`a-switch-in-your-app`,children:`A switch in your app`}),`
`,h.jsx(n.pre,{children:h.jsx(n.code,{className:`language-tsx`,children:`const { theme, setTheme, density, setDensity } = useProvider();
`})}),`
`,h.jsxs(n.p,{children:[`Theme is `,h.jsx(n.code,{children:`system`}),`, `,h.jsx(n.code,{children:`light`}),` or `,h.jsx(n.code,{children:`dark`}),`. Density is `,h.jsx(n.code,{children:`compact`}),` for tools people use all day, `,h.jsx(n.code,{children:`normal`}),` for most apps, or `,h.jsx(n.code,{children:`comfortable`}),` for pages with little on them.`]}),`
`,h.jsx(n.h2,{id:`the-brand`,children:`The brand`}),`
`,h.jsx(n.pre,{children:h.jsx(n.code,{className:`language-tsx`,children:`<Provider brand="kiwi">
`})}),`
`,h.jsxs(n.p,{children:[`An app picks a brand, and leaves it as it is. Without `,h.jsx(n.code,{children:`brand`}),`, it gets the default one. Each works in light and dark, and in each the main button looks nothing like one that deletes.`]}),`
`,h.jsx(o,{of:t}),`
`,h.jsxs(n.p,{children:[`The core team makes brands, and `,h.jsx(n.a,{href:`?path=/docs/governance-contributing--docs`,children:`Contributing`}),` says how to ask for one.`]}),`
`,h.jsx(n.h3,{id:`add-a-brand`,children:`Add a brand`}),`
`,h.jsx(n.p,{children:`One color is enough to start:`}),`
`,h.jsx(n.pre,{children:h.jsx(n.code,{className:`language-sh`,children:`pnpm brand night-shift 1f2937
`})}),`
`,h.jsxs(n.p,{children:[`This makes `,h.jsx(n.code,{children:`packages/tokens/src/brand/night-shift.tokens.json`}),`, with greys and a main color in light and dark, and lists it in `,h.jsx(n.code,{children:`tokens.resolver.json`}),`. Types, CSS, the button at the top of this window and the tests follow. Say what it looks like in its `,h.jsx(n.code,{children:`$description`}),`, which people read under `,h.jsx(n.code,{children:`Provider`}),`. With `,h.jsx(n.code,{children:`--default`}),`, it is what an app without `,h.jsx(n.code,{children:`brand`}),` gets. To remove one, delete its file and its lines in the resolver.`]}),`
`,h.jsx(n.p,{children:`The build measures every brand again: the contrast of its text, and whether the main button looks like one that deletes, including to people who are color blind.`}),`
`,h.jsx(n.h3,{id:`start-from-a-brand-guide`,children:`Start from a brand guide`}),`
`,h.jsxs(n.p,{children:[`A company that already has a brand guide writes it down in one file. Say which color has which job, and leave out what the guide doesn't have. Only `,h.jsx(n.code,{children:`main`}),` is needed:`]}),`
`,h.jsx(n.pre,{children:h.jsx(n.code,{className:`language-json`,children:`{
  "main": "#0b3d91",
  "gray": "#64748b",
  "danger": "#d32f2f",
  "warning": "#ffb300",
  "success": "#2e7d32",
  "info": "#0288d1",
  "buttons": "quiet-delete",
  "fonts": { "heading": "Georgia, serif", "body": "Inter" },
  "headingWeight": 700,
  "corners": { "control": 4, "surface": 12 },
  "extra": { "sunset": "#ff7a00", "sand": "#e8d5b7" }
}
`})}),`
`,h.jsx(n.pre,{children:h.jsx(n.code,{className:`language-sh`,children:`pnpm brand acme brand-guide.json
`})}),`
`,h.jsxs(n.table,{children:[h.jsx(n.thead,{children:h.jsxs(n.tr,{children:[h.jsx(n.th,{children:`In the file`}),h.jsx(n.th,{children:`What it becomes`})]})}),h.jsxs(n.tbody,{children:[h.jsxs(n.tr,{children:[h.jsx(n.td,{children:h.jsx(n.code,{children:`main`})}),h.jsx(n.td,{children:`Links, what is picked, and the main button`})]}),h.jsxs(n.tr,{children:[h.jsx(n.td,{children:h.jsx(n.code,{children:`gray`})}),h.jsxs(n.td,{children:[`The tint of all greys. Without it, they take a hint of `,h.jsx(n.code,{children:`main`})]})]}),h.jsxs(n.tr,{children:[h.jsxs(n.td,{children:[h.jsx(n.code,{children:`danger`}),`, `,h.jsx(n.code,{children:`warning`}),`, `,h.jsx(n.code,{children:`success`}),`, `,h.jsx(n.code,{children:`info`})]}),h.jsx(n.td,{children:`Messages, their icons, and the button that deletes`})]}),h.jsxs(n.tr,{children:[h.jsx(n.td,{children:h.jsx(n.code,{children:`buttons`})}),h.jsxs(n.td,{children:[h.jsx(n.code,{children:`black-main`}),` or `,h.jsx(n.code,{children:`quiet-delete`}),`, mostly for `,h.jsx(n.a,{href:`#a-brand-that-is-red`,children:`a brand that is red`})]})]}),h.jsxs(n.tr,{children:[h.jsxs(n.td,{children:[h.jsx(n.code,{children:`fonts`}),`, `,h.jsx(n.code,{children:`headingWeight`}),`, `,h.jsx(n.code,{children:`corners`})]}),h.jsxs(n.td,{children:[`The same as `,h.jsx(n.a,{href:`#fonts-corners-and-components`,children:`below`}),`. The app loads the fonts`]})]}),h.jsxs(n.tr,{children:[h.jsx(n.td,{children:h.jsx(n.code,{children:`description`})}),h.jsxs(n.td,{children:[`What people read about the brand, under `,h.jsx(n.code,{children:`Provider`})]})]}),h.jsxs(n.tr,{children:[h.jsx(n.td,{children:h.jsx(n.code,{children:`extra`})}),h.jsxs(n.td,{children:[`Colors for pictures, charts and marketing, the same in every brand. Use one through `,h.jsx(n.a,{href:`?path=/docs/product-patterns-your-own-tokens--docs`,children:`a token of your own`})]})]})]})]}),`
`,h.jsxs(n.ul,{children:[`
`,h.jsxs(n.li,{children:[h.jsx(n.strong,{children:`Each color gets lighter and darker steps,`}),` and the command says which step is exactly your color. When text couldn't be read on it, it says what the color became, and why.`]}),`
`,h.jsxs(n.li,{children:[h.jsx(n.strong,{children:`A guide with several main colors needs one for the app.`}),` Take the one that people should see on the main button. The others are `,h.jsx(n.code,{children:`extra`}),`.`]}),`
`,h.jsxs(n.li,{children:[h.jsx(n.strong,{children:`A mistake changes nothing.`}),` The command lists all of them, and writes only when there is none.`]}),`
`,h.jsxs(n.li,{children:[h.jsx(n.strong,{children:`An agent can fill it in`}),` from a PDF. Compare every color with the guide yourself, because a wrong one can still pass every check.`]}),`
`]}),`
`,h.jsx(n.p,{children:`For several brands, give each its name, and say which one is the default. Then the command needs only the file:`}),`
`,h.jsx(n.pre,{children:h.jsx(n.code,{className:`language-json`,children:`{
  "default": "acme",
  "brands": {
    "acme": { "main": "#0b3d91" },
    "acme-kids": { "main": "#14b8a6" }
  }
}
`})}),`
`,h.jsx(n.h3,{id:`a-brand-that-is-red`,children:`A brand that is red`}),`
`,h.jsx(n.p,{children:`A main button in red, orange or yellow looks like the one that deletes, so one of the two has to look different. Which one depends on what your products do:`}),`
`,h.jsxs(n.table,{children:[h.jsx(n.thead,{children:h.jsxs(n.tr,{children:[h.jsx(n.th,{children:`What`}),h.jsx(n.th,{children:h.jsx(n.code,{children:`black-main`})}),h.jsx(n.th,{children:h.jsx(n.code,{children:`quiet-delete`})})]})}),h.jsxs(n.tbody,{children:[h.jsxs(n.tr,{children:[h.jsx(n.td,{children:h.jsx(n.strong,{children:`Main button`})}),h.jsx(n.td,{children:`Black, and white in dark mode`}),h.jsx(n.td,{children:`Your color`})]}),h.jsxs(n.tr,{children:[h.jsx(n.td,{children:h.jsx(n.strong,{children:`Button that deletes`})}),h.jsx(n.td,{children:`Solid red`}),h.jsx(n.td,{children:`White with red text, and solid nowhere`})]}),h.jsxs(n.tr,{children:[h.jsx(n.td,{children:h.jsx(n.strong,{children:`Your color is on`})}),h.jsx(n.td,{children:`Links, and what is picked`}),h.jsx(n.td,{children:`The same, and the main button`})]}),h.jsxs(n.tr,{children:[h.jsx(n.td,{children:h.jsx(n.strong,{children:`Choose it when`})}),h.jsx(n.td,{children:`People delete often, or it can't be undone`}),h.jsx(n.td,{children:`People rarely delete, or have to confirm it first`})]})]})]}),`
`,h.jsx(n.pre,{children:h.jsx(n.code,{className:`language-sh`,children:`pnpm brand chili e2231a --buttons quiet-delete
`})}),`
`,h.jsx(n.p,{children:`Any other color can have these too, such as a blue brand with black buttons. The brand's file then says what each button follows, so you can change it further.`}),`
`,h.jsx(n.p,{children:`In a red brand, errors look much like links and what is picked. The words of an error and its icon have to say it, so look at a form with both before you decide.`}),`
`,h.jsx(n.h3,{id:`fonts-corners-and-components`,children:`Fonts, corners and components`}),`
`,h.jsx(n.p,{children:`A brand can also set these, in the same file. Leave out what stays the same.`}),`
`,h.jsx(n.pre,{children:h.jsx(n.code,{className:`language-json`,children:`{
  "font": {
    "$type": "fontFamily",
    "heading": { "$value": ["Georgia", "serif"] }
  },
  "radius": {
    "$type": "dimension",
    "control": { "$value": { "value": 12, "unit": "px" } }
  },
  "button": {
    "radius": { "$type": "dimension", "$value": "{radius.round}" }
  }
}
`})}),`
`,h.jsxs(n.table,{children:[h.jsx(n.thead,{children:h.jsxs(n.tr,{children:[h.jsx(n.th,{children:`What`}),h.jsx(n.th,{children:`Which`})]})}),h.jsxs(n.tbody,{children:[h.jsxs(n.tr,{children:[h.jsx(n.td,{children:`Fonts`}),h.jsxs(n.td,{children:[h.jsx(n.code,{children:`font.body`}),`, `,h.jsx(n.code,{children:`font.heading`}),`, `,h.jsx(n.code,{children:`font.mono`}),` and `,h.jsx(n.code,{children:`fontWeight.heading`}),`. The app loads the font files`]})]}),h.jsxs(n.tr,{children:[h.jsx(n.td,{children:`Letters of titles`}),h.jsxs(n.td,{children:[h.jsx(n.code,{children:`letterSpacing`}),`, for a font that is wider or closer than ours`]})]}),h.jsxs(n.tr,{children:[h.jsx(n.td,{children:`Corners`}),h.jsxs(n.td,{children:[h.jsx(n.code,{children:`radius.mark`}),`, `,h.jsx(n.code,{children:`radius.item`}),`, `,h.jsx(n.code,{children:`radius.control`}),` and `,h.jsx(n.code,{children:`radius.surface`}),`, from small to large`]})]}),h.jsxs(n.tr,{children:[h.jsx(n.td,{children:`One component`}),h.jsxs(n.td,{children:[`Any `,h.jsx(n.a,{href:`?path=/docs/foundations-tokens--docs`,children:`component token`}),` that isn't a size. It points at a token with a purpose, so it works in dark mode by itself`]})]})]})]}),`
`,h.jsx(n.p,{children:`The steps of space and size, and what a color means, are the same in every brand. So a page made for one still fits in another.`}),`
`,h.jsx(n.h2,{id:`one-section`,children:`One section`}),`
`,h.jsxs(n.p,{children:[`Put a `,h.jsx(n.code,{children:`Provider`}),` around it, or `,h.jsx(n.code,{children:`data-theme`}),`, `,h.jsx(n.code,{children:`data-brand`}),` or `,h.jsx(n.code,{children:`data-density`}),` on any element. What opens from it, such as a menu, follows along.`]}),`
`,h.jsx(o,{of:f})]})}function m(e={}){let{wrapper:n}={...l(),...e.components};return n?h.jsx(n,{...e,children:h.jsx(p,{...e})}):p(e)}var h;function g(){return(g=e((()=>{h=i(),a(),n(),r(),c(),d()})))()}g();export{m as default};