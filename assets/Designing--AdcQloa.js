import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as l,E as n,T as s,Xr as i,k as a,n as o,r}from"./iframe-PVF-oZyb.js";import{r as c,t}from"./Patterns.stories-HN6q6FTA.js";function u(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...l(),...e.components};return f.jsxs(f.Fragment,{children:[f.jsx(s,{title:`Getting started/Design with the system`}),`
`,f.jsx(n.h1,{id:`design-with-the-system`,children:`Design with the system`}),`
`,f.jsxs(n.p,{children:[`How to get from a need to a finished screen. It is the same for designers and engineers, because both make the same decisions, one in a drawing and one in code. The reasons are in `,f.jsx(n.a,{href:`?path=/docs/foundations-principles--docs`,children:`Principles`}),`.`]}),`
`,f.jsx(n.h2,{id:`in-this-order`,children:`In this order`}),`
`,f.jsx(n.p,{children:`Each step is easier to change than the one after it, so don't start with the last.`}),`
`,f.jsxs(n.ol,{children:[`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`Say the need in one sentence:`}),` who, what they want to do, and what they know already. "Someone invites a teammate, and has only their email."`]}),`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`Find what does it.`}),` Search `,f.jsx(n.a,{href:`?path=/docs/getting-started-components--docs`,children:`All components`}),` for the need, not for a shape. Then look at the whole pages in `,f.jsx(n.a,{href:`?path=/docs/patterns--docs`,children:`Patterns`}),`.`]}),`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`Use real words.`}),` Take the longest name, the empty list and the real error message. Example text always fits, so it hides the problems.`]}),`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`Set the distances.`}),` Ask of each pair of neighbours how much they belong together, and take the gap with that name from `,f.jsx(n.a,{href:`?path=/docs/foundations-spacing--docs`,children:`Spacing`}),`.`]}),`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`Give each text a role`}),` from `,f.jsx(n.a,{href:`?path=/docs/foundations-typography--docs`,children:`Typography`}),`. If everything is important, nothing is.`]}),`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`Choose the one main action.`}),` It gets the solid button. The rest are quieter.`]}),`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`Add color last,`}),` and only where it means something. See `,f.jsx(n.a,{href:`?path=/docs/foundations-color--docs`,children:`Color`}),`.`]}),`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`Go through the states:`}),` loading, empty, wrong, done, and not allowed. `,f.jsx(n.a,{href:`?path=/docs/foundations-states--docs`,children:`States`}),` says which are needed.`]}),`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`Look at it on a phone,`}),` in dark mode and at each density. The buttons at the top of this window switch them.`]}),`
`]}),`
`,f.jsx(n.h2,{id:`one-screen-read-closely`,children:`One screen, read closely`}),`
`,f.jsx(n.p,{children:`This form is short, and four of the five principles decided how it looks:`}),`
`,f.jsx(o,{of:t}),`
`,f.jsxs(n.table,{children:[f.jsx(n.thead,{children:f.jsxs(n.tr,{children:[f.jsx(n.th,{children:`What you see`}),f.jsx(n.th,{children:`Why`}),f.jsx(n.th,{children:`Principle`})]})}),f.jsxs(n.tbody,{children:[f.jsxs(n.tr,{children:[f.jsx(n.td,{children:`Each label is much closer to its own input than to the one above`}),f.jsx(n.td,{children:`Nobody wonders which input it names`}),f.jsx(n.td,{children:`Space`})]}),f.jsxs(n.tr,{children:[f.jsx(n.td,{children:`No boxes or lines around the fields`}),f.jsx(n.td,{children:`The distances already show the groups`}),f.jsx(n.td,{children:`Space`})]}),f.jsxs(n.tr,{children:[f.jsx(n.td,{children:`One solid button, named by what it does`}),f.jsx(n.td,{children:`People know what a press will do`}),f.jsx(n.td,{children:`Clear`})]}),f.jsxs(n.tr,{children:[f.jsx(n.td,{children:`The button stands further away than the fields do from each other`}),f.jsx(n.td,{children:`It finishes the whole form, not the last field`}),f.jsx(n.td,{children:`Space`})]}),f.jsxs(n.tr,{children:[f.jsx(n.td,{children:`Inputs and the list to pick from look alike and have the same height`}),f.jsx(n.td,{children:`Learned once, known everywhere`}),f.jsx(n.td,{children:`The same`})]}),f.jsxs(n.tr,{children:[f.jsx(n.td,{children:`Press the button with an empty field, and the error shows under it, in words`}),f.jsx(n.td,{children:`It is found by eye, by keyboard and by ear`}),f.jsx(n.td,{children:`For everyone`})]})]})]}),`
`,f.jsx(n.p,{children:`None of this is set by hand. The code under the example has no distances and no colors, because the components bring these decisions with them.`}),`
`,f.jsx(n.h2,{id:`in-a-drawing-tool`,children:`In a drawing tool`}),`
`,f.jsxs(n.p,{children:[`Storybook is where to see every component. `,f.jsx(n.a,{href:`?path=/docs/governance-figma--docs`,children:`Figma`}),` says whether to have a design library as well.`]}),`
`,f.jsxs(n.ul,{children:[`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`Use the names, not the values.`}),` Write `,f.jsx(n.code,{children:`bg.subtle`}),` and `,f.jsx(n.code,{children:`gap.fields`}),` in a drawing, not a color code and "24". The name survives a new theme, and an engineer can type it as it is.`]}),`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`Take sizes from the scales.`}),` A tool that reads W3C Design Tokens can load the files in `,f.jsx(n.code,{children:`packages/tokens/src`}),`.`]}),`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`Draw the phone first,`}),` at normal density and in light mode. The system makes the other densities and dark mode, so check those in Storybook and don't draw them.`]}),`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`Hand over decisions.`}),` Say what belongs together, what comes first and what happens when something goes wrong. A picture shows none of that.`]}),`
`]}),`
`,f.jsx(n.h2,{id:`in-code`,children:`In code`}),`
`,f.jsxs(n.ul,{children:[`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`Start with the component and its props.`}),` Reach for its parts, or for a `,f.jsx(n.code,{children:`Box`}),`, only when the props can't do it.`]}),`
`,f.jsxs(n.li,{children:[f.jsxs(n.strong,{children:[`If you need `,f.jsx(n.code,{children:`style`}),` for more than a width, stop.`]}),` Either there is a prop, or the system is missing something. Both are worth knowing. `,f.jsx(n.a,{href:`?path=/docs/getting-started-installation--docs`,children:`Try something out`}),` says how to test an idea first.`]}),`
`,f.jsxs(n.li,{children:[f.jsx(n.strong,{children:`Speak up when a drawing and the system differ.`}),` Often the drawing used an old size. Sometimes it found something better, and then it belongs in the system.`]}),`
`]}),`
`,f.jsx(n.h2,{id:`questions-for-a-review`,children:`Questions for a review`}),`
`,f.jsx(n.p,{children:`Ask these of a drawing and of finished code. A "no" is something to fix, not a matter of taste.`}),`
`,f.jsxs(n.ul,{children:[`
`,f.jsx(n.li,{children:`Can it be used with only a keyboard, and does it make sense read aloud?`}),`
`,f.jsx(n.li,{children:`Is it clear in two seconds what to do first?`}),`
`,f.jsx(n.li,{children:`Are the groups visible without the lines and colors?`}),`
`,f.jsx(n.li,{children:`Does each distance, size and color have a name?`}),`
`,f.jsx(n.li,{children:`Does the same thing look and work the same as on other pages?`}),`
`,f.jsx(n.li,{children:`Does it still work with the longest text, with nothing, and with an error?`}),`
`,f.jsx(n.li,{children:`Does it work on a phone, in dark mode and at each density?`}),`
`]}),`
`,f.jsxs(n.p,{children:[`When something is missing in the system, `,f.jsx(n.a,{href:`?path=/docs/governance-contributing--docs`,children:`Contributing`}),` says whether it belongs there, and how to add it.`]})]})}function d(e={}){let{wrapper:n}={...l(),...e.components};return n?f.jsx(n,{...e,children:f.jsx(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=i(),a(),n(),r(),c()})))()}p();export{d as default};