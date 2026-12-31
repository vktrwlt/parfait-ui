import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as s,E as n,T as r,Xr as i,k as a}from"./iframe-PVF-oZyb.js";import{n as o,t}from"./sla-DhvJvQ7m.js";function c(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...s(),...e.components};return u.jsxs(u.Fragment,{children:[u.jsx(r,{title:`Governance/Contributing`}),`
`,u.jsx(n.h1,{id:`contributing`,children:`Contributing`}),`
`,u.jsxs(n.p,{children:[`How something gets into the system: what belongs here, how to propose it, and who decides. Once the answer is yes, `,u.jsx(n.a,{href:`?path=/docs/governance-work-on-the-system--docs`,children:`Work on the system`}),` has the steps to build it.`]}),`
`,u.jsx(n.h2,{id:`from-a-need-to-the-system`,children:`From a need to the system`}),`
`,u.jsx(n.p,{children:`Stop at the first step that works:`}),`
`,u.jsxs(n.ol,{children:[`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Use a component,`}),` or put several together.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Build it in your product,`}),` from `,u.jsx(n.code,{children:`Stack`}),`, `,u.jsx(n.code,{children:`Card`}),` and tokens.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Show it to others,`}),` in the shared Storybook. `,u.jsx(n.a,{href:`?path=/docs/product-patterns-share-between-products--docs`,children:`Share between products`}),` says how.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Propose it,`}),` when it passes the test below.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Try it as experimental,`}),` in a real app, with an owner. This settles its props and guidance. Whether people want it is already clear by then. After `,o.experimental.atMost,` it moves into the system or is removed.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`Move it into the system.`}),` From then on, the core team maintains it.`]}),`
`]}),`
`,u.jsx(n.p,{children:`A change to a component that is already here takes steps 4 to 6 as well. The changed one is tried as experimental, not as a copy in an app, so its fixes still come from one place.`}),`
`,u.jsx(n.h2,{id:`does-it-belong-in-the-system`,children:`Does it belong in the system?`}),`
`,u.jsx(n.p,{children:`Everything added has to be kept, learned and chosen between, so the answer is often no. It belongs here when all of these are true:`}),`
`,u.jsxs(n.ul,{children:[`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`It is needed.`}),` You can show where, and that others could use it too. How many products have to need it depends on the component: a date picker is useful to all from the first day, and a rare chart has to prove itself.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`It is new.`}),` No component does it, even with other props or combined with another one. If one nearly does, propose the prop. It has to pass the same test.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`It is general.`}),` Its name and props say nothing about one product: `,u.jsx(n.code,{children:`Item`}),`, not `,u.jsx(n.code,{children:`InvoiceRow`}),`.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`It is settled.`}),` People have used it in a real product, tests with them went well, and it has stopped changing. While an A/B test on it still runs, it is too early: here, every change has to suit all apps. `,u.jsx(n.a,{href:`?path=/docs/governance-how-it-is-run--docs`,children:`How it is run`}),` says why.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`It can be finished.`}),` Someone will do all the work: each state, keys and screen readers, light and dark, the phone, and its guidance.`]}),`
`]}),`
`,u.jsx(n.h2,{id:`propose-it`,children:`Propose it`}),`
`,u.jsx(n.p,{children:`A few sentences are enough, and quicker to change than a drawing or code.`}),`
`,u.jsx(n.pre,{children:u.jsx(n.code,{className:`language-md`,children:`**Need:** who wants to do what, and in which products
**Now:** what they use today, and what goes wrong
**Closest:** the component that nearly does it, and why it doesn't
**Idea:** its name, its main props, and a sketch
**Open:** what we are not sure about
`})}),`
`,u.jsx(n.h2,{id:`how-it-is-decided`,children:`How it is decided`}),`
`,u.jsxs(n.table,{children:[u.jsx(n.thead,{children:u.jsxs(n.tr,{children:[u.jsx(n.th,{children:`Proposal`}),u.jsx(n.th,{children:`What it needs`}),u.jsx(n.th,{children:`An answer within`})]})}),u.jsxs(n.tbody,{children:[u.jsxs(n.tr,{children:[u.jsx(n.td,{children:`A prop`}),u.jsx(n.td,{children:`A need you can show, and no way to do it by putting components together`}),u.jsx(n.td,{children:o.proposals.answer})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:`A component`}),u.jsx(n.td,{children:`The same, with an owner, a design, and what user tests in a product showed`}),u.jsx(n.td,{children:o.proposals.answer})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:`A brand`}),u.jsx(n.td,{children:`The reason, and a named person who will keep it up to date`}),u.jsx(n.td,{children:o.proposals.answer})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:`A breaking change`}),u.jsx(n.td,{children:`No other way to do it, and a script that updates apps`}),u.jsx(n.td,{children:`It waits for a major version, and for the apps to move`})]})]})]}),`
`,u.jsx(n.p,{children:`The core team decides case by case, and says why.`}),`
`,u.jsxs(n.p,{children:[`A fix needs no proposal. `,u.jsx(n.a,{href:`?path=/docs/governance-support--docs`,children:`Support`}),` says how soon it comes, and a test that shows the mistake makes it quicker.`]}),`
`,u.jsxs(n.ul,{children:[`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`A no comes with a next step:`}),` the component that already does it, or how to build it in the product.`]}),`
`,u.jsxs(n.li,{children:[u.jsx(n.strong,{children:`A yes comes with a name:`}),` who on the core team will build it with you.`]}),`
`]}),`
`,u.jsx(n.h2,{id:`who-does-what`,children:`Who does what`}),`
`,u.jsx(n.p,{children:`Designers and engineers make each step together. One of them leads it:`}),`
`,u.jsxs(n.table,{children:[u.jsx(n.thead,{children:u.jsxs(n.tr,{children:[u.jsx(n.th,{children:`Step`}),u.jsx(n.th,{children:`Leads`}),u.jsx(n.th,{children:`The other`})]})}),u.jsxs(n.tbody,{children:[u.jsxs(n.tr,{children:[u.jsx(n.td,{children:`The need, and where it shows up`}),u.jsx(n.td,{children:`Designer`}),u.jsx(n.td,{children:`Searches the components and the code for what comes close`})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:`Its name and props`}),u.jsx(n.td,{children:`Engineer`}),u.jsx(n.td,{children:`Checks that the words are the ones people use`})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:`Its look in each state, with long and missing content`}),u.jsx(n.td,{children:`Designer`}),u.jsx(n.td,{children:`Says early what is hard to build, or to use with a keyboard`})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:`Behavior, keys and screen readers`}),u.jsx(n.td,{children:`Engineer`}),u.jsx(n.td,{children:`Tries it without a mouse`})]}),u.jsxs(n.tr,{children:[u.jsxs(n.td,{children:[`Every picture of `,u.jsx(n.code,{children:`pnpm photos`})]}),u.jsx(n.td,{children:`Designer`}),u.jsx(n.td,{children:`Fixes what looks off, at the token or the style`})]}),u.jsxs(n.tr,{children:[u.jsx(n.td,{children:`When to use it, what to avoid, and why it is so`}),u.jsx(n.td,{children:`Both`}),u.jsx(n.td,{children:`Write it together, while the reasons are fresh`})]})]})]}),`
`,u.jsx(n.p,{children:`The core team reviews all of it before it is merged, including its own work.`})]})}function l(e={}){let{wrapper:n}={...s(),...e.components};return n?u.jsx(n,{...e,children:u.jsx(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=i(),a(),n(),t()})))()}d();export{l as default};