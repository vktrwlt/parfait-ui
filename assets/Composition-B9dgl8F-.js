import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as p,E as n,T as s,Xr as l,k as c,n as d,r}from"./iframe-PVF-oZyb.js";import{a,i,n as u,o,r as f,t}from"./Composition.stories-DOXh8Hxg.js";function m(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,strong:`strong`,...p(),...e.components};return g.jsxs(g.Fragment,{children:[g.jsx(s,{of:t}),`
`,g.jsx(n.h1,{id:`composition`,children:`Composition`}),`
`,g.jsx(n.p,{children:`One component with props does almost everything, and puts its label, help text and error in the right order. Place its parts by hand only when no prop can do it.`}),`
`,g.jsxs(n.p,{children:[`Parts give you that work back: a forgotten `,g.jsx(n.code,{children:`Field.Error`}),` means nobody sees what is wrong. So try the props first. If you need the same parts often, the component is missing a prop, so add one.`]}),`
`,g.jsx(n.p,{children:`Each component's page lists its parts under "Parts, as a last resort". Here are four cases, each with the reason.`}),`
`,g.jsx(n.h2,{id:`a-link-beside-a-label`,children:`A link beside a label`}),`
`,g.jsxs(n.p,{children:[g.jsx(n.strong,{children:`Why props can't:`}),` everything in `,g.jsx(n.code,{children:`label`}),` becomes the input's name. A screen reader would say "API key Where do I find it?" as its name.`]}),`
`,g.jsxs(n.p,{children:[g.jsx(n.strong,{children:`What to do:`}),` put `,g.jsx(n.code,{children:`Field.Label`}),` and the `,g.jsx(n.code,{children:`Link`}),` side by side in a `,g.jsx(n.code,{children:`Stack`}),`. Only the label names the input.`]}),`
`,g.jsx(d,{of:f}),`
`,g.jsx(n.h2,{id:`options-with-more-than-text`,children:`Options with more than text`}),`
`,g.jsxs(n.p,{children:[g.jsx(n.strong,{children:`Why props can't:`}),` the `,g.jsx(n.code,{children:`label`}),` of an option is plain text, so typing a letter can find it. A face isn't text.`]}),`
`,g.jsxs(n.p,{children:[g.jsx(n.strong,{children:`What to do:`}),` give each `,g.jsx(n.code,{children:`Select.Option`}),` a `,g.jsx(n.code,{children:`textValue`}),` with the name, so typing still works. `,g.jsx(n.code,{children:`ComboBox`}),` and `,g.jsx(n.code,{children:`MultiSelect`}),` do the same. In a `,g.jsx(n.code,{children:`Menu`}),` you don't need parts: an item's `,g.jsx(n.code,{children:`icon`}),` takes a face.`]}),`
`,g.jsx(d,{of:i}),`
`,g.jsx(n.h2,{id:`a-field-between-options`,children:`A field between options`}),`
`,g.jsxs(n.p,{children:[g.jsx(n.strong,{children:`Why props can't:`}),` `,g.jsx(n.code,{children:`options`}),` takes only what can be picked.`]}),`
`,g.jsxs(n.p,{children:[g.jsx(n.strong,{children:`What to do:`}),` put the `,g.jsx(n.code,{children:`Field`}),` right after the option it belongs to, with an `,g.jsx(n.code,{children:`aria-label`}),` that makes sense by itself.`]}),`
`,g.jsx(d,{of:u}),`
`,g.jsx(n.h2,{id:`a-row-of-totals`,children:`A row of totals`}),`
`,g.jsxs(n.p,{children:[g.jsx(n.strong,{children:`Why props can't:`}),` `,g.jsx(n.code,{children:`rows`}),` has one object for each thing, and a total isn't one of them.`]}),`
`,g.jsxs(n.p,{children:[g.jsx(n.strong,{children:`What to do:`}),` write the rows yourself, and make the total bold. If the table also sorts, keep the total outside it, or it would be sorted too.`]}),`
`,g.jsx(d,{of:a})]})}function h(e={}){let{wrapper:n}={...p(),...e.components};return n?g.jsx(n,{...e,children:g.jsx(m,{...e})}):m(e)}var g;function _(){return(_=e((()=>{g=l(),c(),n(),r(),o()})))()}_();export{h as default};