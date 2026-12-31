import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,E as n,T as r,Xr as i,a,k as s,o}from"./iframe-PVF-oZyb.js";import{a as c,o as l}from"./Tokens-nXoL58AG.js";function u(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return f.jsxs(f.Fragment,{children:[f.jsx(r,{title:`Foundations/Color`}),`
`,f.jsx(n.h1,{id:`color`,children:`Color`}),`
`,f.jsxs(n.p,{children:[`Colors are named by what they are for, not by shade. `,f.jsx(n.code,{children:`bg`}),` is for fills, `,f.jsx(n.code,{children:`fg`}),` for text and icons, `,f.jsx(n.code,{children:`border`}),` for lines. Each switches between light and dark by itself.`]}),`
`,f.jsxs(n.p,{children:[`The same names work as props, `,f.jsx(n.code,{children:`<Box bg="subtle">`}),`, and in CSS, `,f.jsx(n.code,{children:`var(--parfait-bg-subtle)`}),`.`]}),`
`,f.jsxs(n.ul,{children:[`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`Color means something.`}),` Put a tone on the icon, edge or background. Longer text stays `,f.jsx(n.code,{children:`default`}),` or `,f.jsx(n.code,{children:`muted`}),`.`]}),`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`Deleting has a look of its own.`}),` It is solid red, and the main button never looks like it. A brand that is red itself `,f.jsx(n.a,{href:`?path=/docs/foundations-themes-and-density--docs`,children:`changes one of the two`}),`.`]}),`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`Never color alone.`}),` The words must say it too.`]}),`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`One solid primary button in each area.`}),` Anything that deletes is `,f.jsx(n.code,{children:`danger`}),`.`]}),`
`]}),`
`,f.jsx(c,{groups:[`bg`,`fg`,`border`]}),`
`,f.jsx(n.h2,{id:`contrast`,children:`Contrast`}),`
`,f.jsxs(n.p,{children:[`These are the ratios of the brand in the toolbar. The build measures every brand, and stops when two colors are too close. Text needs 4.5 to 1, and the edges of inputs need 3 to 1, as `,f.jsx(n.a,{href:`https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html`,rel:`nofollow`,children:`WCAG`}),` asks.`]}),`
`,f.jsx(a,{}),`
`,f.jsx(n.h2,{id:`a-color-that-isnt-here`,children:`A color that isn't here`}),`
`,f.jsxs(n.ul,{children:[`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`A meaning only your product has,`}),` such as a night shift, is a token of your own. `,f.jsx(n.a,{href:`?path=/docs/product-patterns-your-own-tokens--docs`,children:`Your own tokens`}),` shows how to add one.`]}),`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`A color for a whole brand`}),` belongs to the brand. `,f.jsx(n.a,{href:`?path=/docs/foundations-themes-and-density--docs`,children:`Themes and density`}),` has them.`]}),`
`]}),`
`,f.jsxs(n.p,{children:[`Never give a `,f.jsx(n.code,{children:`--parfait-`}),` variable another value. A brand has to look the same in every product, and a color that changes in one app has no measured contrast.`]})]})}function d(e={}){let{wrapper:n}={...t(),...e.components};return n?f.jsx(n,{...e,children:f.jsx(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=i(),s(),n(),o(),l()})))()}p();export{d as default};