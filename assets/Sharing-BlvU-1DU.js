import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as s,E as n,T as r,Xr as i,k as a}from"./iframe-PVF-oZyb.js";import{n as o,t}from"./sla-DhvJvQ7m.js";function c(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...s(),...e.components};return u.jsxs(u.Fragment,{children:[u.jsx(r,{title:`Product patterns/Share between products`}),`
`,u.jsx(n.h1,{id:`share-between-products`,children:`Share between products`}),`
`,u.jsx(n.p,{children:`How one product gives another something it built, without the design system in between. A pattern, such as a shift planner or a filter bar, belongs to the product that made it: its code, its fixes and its releases.`}),`
`,u.jsx(n.h2,{id:`copy-it-or-install-it`,children:`Copy it, or install it?`}),`
`,u.jsxs(n.table,{children:[u.jsx(n.thead,{children:u.jsxs(n.tr,{children:[u.jsx(n.th,{children:`Question`}),u.jsx(n.th,{children:`Copy`}),u.jsx(n.th,{children:`Package`})]})}),u.jsxs(n.tbody,{children:[u.jsxs(n.tr,{children:[u.jsx(n.td,{children:u.jsx(n.strong,{children:`For`})}),u.jsx(n.td,{children:`Trying an idea, or changing it`}),u.jsx(n.td,{children:`The same feature in both products`})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:u.jsx(n.strong,{children:`How`})}),u.jsx(n.td,{children:`A registry of the product, which copies the code into the app`}),u.jsxs(n.td,{children:[`npm, such as `,u.jsx(n.code,{children:`@orders/planner`})]})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:u.jsx(n.strong,{children:`Who fixes it`})}),u.jsx(n.td,{children:`Whoever copied it`}),u.jsx(n.td,{children:`The product that publishes it`})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:u.jsx(n.strong,{children:`How fixes arrive`})}),u.jsx(n.td,{children:`They don't. Each copy is on its own`}),u.jsx(n.td,{children:`With an update`})]})]})]}),`
`,u.jsx(n.p,{children:`If both products have to behave the same and get fixes together, make a package. If not, copy it.`}),`
`,u.jsx(n.h3,{id:`a-copy-is-for-a-trial`,children:`A copy is for a trial`}),`
`,u.jsxs(n.p,{children:[`Write the date at the top of it. After `,o.copiedPatterns.trial,`, do one of these:`]}),`
`,u.jsxs(n.ul,{children:[`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Keep it,`}),` as your own code.`]}),`
`,u.jsx(n.li,{children:u.jsx(n.strong,{children:`Remove it.`})}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Install it,`}),` if both products turn out to need the same.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Propose it`}),` for the system, if it would help other products too. Being shared isn't enough: `,u.jsx(n.a,{href:`?path=/docs/governance-contributing--docs`,children:`Contributing`}),` says what is.`]}),`
`]}),`
`,u.jsxs(n.p,{children:[`A copy still gets its buttons and inputs from `,u.jsx(n.code,{children:`@parfait-ui/react`}),`, so fixes to those arrive as always. Don't copy the components of the system itself. `,u.jsx(n.a,{href:`?path=/docs/governance-contributing--docs`,children:`Contributing`}),` says how to try a change to one.`]}),`
`,u.jsx(n.h3,{id:`a-package-lives-with-its-product`,children:`A package lives with its product`}),`
`,u.jsxs(n.p,{children:[`Its code stays in the product's own repo, under the product's own name: `,u.jsx(n.code,{children:`@orders/planner`}),`, not `,u.jsx(n.code,{children:`@parfait-ui/planner`}),`. In a company with one large repo, that is the product's folder, with the product as its reviewer.`]}),`
`,u.jsx(n.pre,{children:u.jsx(n.code,{className:`language-json`,children:`{
  "name": "@orders/planner",
  "peerDependencies": {
    "@parfait-ui/react": "^1.8.0"
  }
}
`})}),`
`,u.jsxs(n.ul,{children:[`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`The app brings Parfait UI.`}),` The package asks for it in `,u.jsx(n.code,{children:`peerDependencies`}),`, and never has its own copy. Two versions on one page change each other's looks.`]}),`
`,u.jsxs(n.li,{children:[u.jsxs(n.strong,{children:[`It has no `,u.jsx(n.code,{children:`brand`}),`, `,u.jsx(n.code,{children:`theme`}),` or `,u.jsx(n.code,{children:`density`}),` of its own.`]}),` It takes those of the app around it.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Its tokens keep the prefix of the product that made it,`}),` such as `,u.jsx(n.code,{children:`orders`}),`. A copy takes the prefix of the app it is in.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`It moves to a new major first.`}),` The old one gets no fixes, so a slow package holds back every app it is in. While apps move over, it accepts both: `,u.jsx(n.code,{children:`"^1.8.0 || ^2.0.0"`}),`.`]}),`
`]}),`
`,u.jsx(n.p,{children:`Publish a package only if someone will keep maintaining it.`}),`
`,u.jsx(n.h3,{id:`when-a-part-of-it-moves-here`,children:`When a part of it moves here`}),`
`,u.jsx(n.p,{children:`Only what is general moves. A grid for schedules could become a component of the system, while the rules for shifts and the data stay with the product.`}),`
`,u.jsx(n.h2,{id:`show-it-to-others`,children:`Show it to others`}),`
`,u.jsx(n.p,{children:`Each team that shares has a Storybook, and this one shows it in the sidebar, under "Product patterns". So people find a pattern with the same search as a component, and see it before they build their own.`}),`
`,u.jsxs(n.p,{children:[u.jsx(n.strong,{children:`Not built yet:`}),` the shared setup, `,u.jsx(n.code,{children:`@parfait-ui/storybook`}),`, and the first pattern in the sidebar.`]}),`
`,u.jsxs(n.ol,{children:[`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Publish your Storybook`}),` where people in the company can open it, and let this one read it. Letting everyone open it isn't enough: its server also has to list this Storybook's address, and accept sign-ins that come from it.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Use the shared setup.`}),` It has the buttons for brand, mode and density, and the accessibility checks. Without it, those buttons at the top of this window don't reach your patterns.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Describe each pattern:`}),` its owner, its status, what people need it for, and which products use it.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Add your Storybook`}),` to `,u.jsx(n.code,{children:`refs`}),` in `,u.jsx(n.code,{children:`apps/storybook/.storybook/main.ts`}),`:`]}),`
`]}),`
`,u.jsx(n.pre,{children:u.jsx(n.code,{className:`language-ts`,children:`refs: {
  orders: {
    title: "Product patterns: Orders",
    url: "https://storybook.orders.example.com",
    expanded: false,
  },
},
`})}),`
`,u.jsx(n.p,{children:`What is in there isn't part of the system, and the core team doesn't maintain it. If a team's Storybook is down, only its own part of the sidebar shows an error.`}),`
`,u.jsx(n.h3,{id:`every-month-the-core-team-goes-through-them`,children:`Every month, the core team goes through them`}),`
`,u.jsxs(n.table,{children:[u.jsx(n.thead,{children:u.jsxs(n.tr,{children:[u.jsx(n.th,{children:`What we see`}),u.jsx(n.th,{children:`What happens`})]})}),u.jsxs(n.tbody,{children:[u.jsxs(n.tr,{children:[u.jsx(n.td,{children:`A component already does this`}),u.jsx(n.td,{children:`The team uses that one`})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:`Two teams built the same thing`}),u.jsx(n.td,{children:`They agree on one`})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:`It would help other products too`}),u.jsx(n.td,{children:`It is proposed for the system`})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:`It is useful to one product`}),u.jsx(n.td,{children:`It stays there`})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:`It has no owner, or its trial is over`}),u.jsx(n.td,{children:`It leaves the sidebar`})]})]})]})]})}function l(e={}){let{wrapper:n}={...s(),...e.components};return n?u.jsx(n,{...e,children:u.jsx(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=i(),a(),n(),t()})))()}d();export{l as default};