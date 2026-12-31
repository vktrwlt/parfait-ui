import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,E as n,T as r,Xr as i,k as a}from"./iframe-PVF-oZyb.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(r,{title:`Foundations/Principles`}),`
`,c.jsx(n.h1,{id:`principles`,children:`Principles`}),`
`,c.jsx(n.p,{children:`What we choose when two good things pull apart. Each principle takes a side, and the order matters: when two disagree, the higher one wins.`}),`
`,c.jsx(n.h2,{id:`1-working-for-everyone-before-looking-sharp`,children:`1. Working for everyone, before looking sharp`}),`
`,c.jsx(n.p,{children:`People use a screen tired, in sunlight, with a keyboard, or by ear. Something that only some people can use is not finished, however good it looks.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`In a design:`}),` draw the keyboard focus, the error and the long text along with the rest. Say everything in words, and let color repeat it.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`In code:`}),` keep the behavior that React Aria gives. Fix the component when a check fails, never the check.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`What it decided:`}),` a list opens on a press and not on focus, even though that takes one more press. Otherwise it covers the error that people came back to read.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`2-clear-before-clever`,children:`2. Clear, before clever`}),`
`,c.jsx(n.p,{children:`People come to get something done. They should see what to do first, and be able to guess what happens when they press.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`In a design:`}),` one solid button in each area. A label says what a thing does: "Send invite", not "Submit".`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`In code:`}),` a name says what it changes. `,c.jsx(n.code,{children:`tone="danger"`}),` can be read without the docs, `,c.jsx(n.code,{children:`variant="2"`}),` can't.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`What it decided:`}),` a button that opens a menu ends in an arrow, so nobody presses it expecting something to happen at once.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`3-space-before-lines-and-color`,children:`3. Space, before lines and color`}),`
`,c.jsx(n.p,{children:`Distance is the quietest way to show what belongs together. Lines, boxes and colors all ask to be looked at, so they come after it, and only with a reason.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`In a design:`}),` place everything in black and white first. If the groups can't be seen, change a distance before adding a line.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`In code:`}),` a `,c.jsx(n.code,{children:`Stack`}),` with a named gap before a `,c.jsx(n.code,{children:`Separator`}),` or another `,c.jsx(n.code,{children:`Card`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`What it decided:`}),` greys are plain, and the brand color is only for the main action, links and what is picked. So color still means something when it shows up.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`4-the-same-before-special`,children:`4. The same, before special`}),`
`,c.jsx(n.p,{children:`What works one way everywhere has to be learned only once. A small improvement in one place costs more than it gives, because now there are two ways.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`In a design:`}),` use what is there, even if yours would fit this page a little better. If it is better everywhere, change it everywhere.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`In code:`}),` a token before a number, a prop before a copy, and the same word for the same thing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`What it decided:`}),` every danger button in a brand looks the same, on each row of a list too. There is no quieter one to choose between.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`5-easy-to-get-right-before-easy-to-change`,children:`5. Easy to get right, before easy to change`}),`
`,c.jsx(n.p,{children:`The shortest way to write something should also be the right way. Freedom that mostly leads to mistakes is not a feature.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`In a design:`}),` give a component the choices that people need, not every one that is possible. Each choice is a question someone has to answer.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`In code:`}),` one component with props, and parts as a last resort. A wrong name is an error while typing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`What it decided:`}),` only layout components take padding and gaps. A `,c.jsx(n.code,{children:`Button`}),` can't be given a margin, so two pages can't space it differently.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`every-number-has-a-reason`,children:`Every number has a reason`}),`
`,c.jsx(n.p,{children:`A number that nobody can explain gets changed by the next person. These are the ones the rest is built on, and where each is explained:`}),`
`,c.jsxs(n.table,{children:[c.jsx(n.thead,{children:c.jsxs(n.tr,{children:[c.jsx(n.th,{children:`Number`}),c.jsx(n.th,{children:`Sets`}),c.jsx(n.th,{children:`Explained in`})]})}),c.jsxs(n.tbody,{children:[c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`4px`}),c.jsx(n.td,{children:`Space, sizes and line heights`}),c.jsx(n.td,{children:c.jsx(n.a,{href:`?path=/docs/foundations-spacing--docs`,children:`Spacing`})})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`1.125`}),c.jsx(n.td,{children:`The steps between text sizes`}),c.jsx(n.td,{children:c.jsx(n.a,{href:`?path=/docs/foundations-typography--docs`,children:`Typography`})})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`44px`}),c.jsx(n.td,{children:`The height of most buttons and inputs`}),c.jsx(n.td,{children:c.jsx(n.a,{href:`?path=/docs/foundations-shape-and-depth--docs`,children:`Shape and depth`})})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`24px`}),c.jsx(n.td,{children:`The smallest thing to press`}),c.jsx(n.td,{children:c.jsx(n.a,{href:`?path=/docs/foundations-accessibility--docs`,children:`Accessibility`})})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`4.5 to 1`}),c.jsx(n.td,{children:`The contrast of text`}),c.jsx(n.td,{children:c.jsx(n.a,{href:`?path=/docs/foundations-color--docs`,children:`Color`})})]}),c.jsxs(n.tr,{children:[c.jsx(n.td,{children:`100 to 150ms`}),c.jsx(n.td,{children:`How fast a state changes`}),c.jsx(n.td,{children:c.jsx(n.a,{href:`?path=/docs/foundations-states--docs`,children:`States`})})]})]})]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.a,{href:`?path=/docs/foundations-strict-or-open--docs`,children:`Strict or open`}),` says what the last two principles cost a product, and what to do when you are stuck. `,c.jsx(n.a,{href:`?path=/docs/getting-started-design-with-the-system--docs`,children:`Design with the system`}),` turns these principles into steps. `,c.jsx(n.a,{href:`?path=/docs/governance-decisions--docs`,children:`Decisions`}),` has what each choice costs.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=i(),a(),n()})))()}l();export{s as default};