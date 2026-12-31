import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as p,E as n,T as s,Xr as u,k as c,n as l,r}from"./iframe-PVF-oZyb.js";import{a,o}from"./Tokens-nXoL58AG.js";import{i,n as d,r as f,t}from"./Spacing.stories-D_8gVpvH.js";import{r as m,t as h}from"./Stack.doc.stories-BHmXT2Xo.js";function g(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...p(),...e.components};return v.jsxs(v.Fragment,{children:[v.jsx(s,{of:t}),`
`,v.jsx(n.h1,{id:`spacing`,children:`Spacing`}),`
`,v.jsxs(n.p,{children:[`Distance shows what belongs together. The closer two things are, the more they look like one. `,v.jsx(n.code,{children:`Form`}),`, `,v.jsx(n.code,{children:`Dialog`}),` and the other components use these distances by themselves.`]}),`
`,v.jsx(n.h2,{id:`between-things`,children:`Between things`}),`
`,v.jsx(n.p,{children:`From near to far. Switch the density in the toolbar to see the sizes change.`}),`
`,v.jsx(f,{}),`
`,v.jsxs(n.p,{children:[`In a layout, give `,v.jsx(n.code,{children:`Stack`}),`, `,v.jsx(n.code,{children:`Grid`}),` or `,v.jsx(n.code,{children:`Card`}),` a gap by name: `,v.jsx(n.code,{children:`gap="inline"`}),`. Names follow the density. A number, such as `,v.jsx(n.code,{children:`gap={4}`}),`, is an exact size: steps of 4px.`]}),`
`,v.jsx(n.h2,{id:`text-to-read`,children:`Text to read`}),`
`,v.jsxs(n.p,{children:[`An article is `,v.jsx(n.code,{children:`Stack`}),`s inside each other, with a gap for each distance. The closer the heading, the clearer what it belongs to.`]}),`
`,v.jsxs(n.ul,{children:[`
`,v.jsxs(n.li,{children:[v.jsx(n.strong,{children:v.jsx(n.code,{children:`section`})}),` between sections, and `,v.jsx(n.strong,{children:v.jsx(n.code,{children:`subsection`})}),` above a smaller heading inside one.`]}),`
`,v.jsxs(n.li,{children:[v.jsx(n.strong,{children:v.jsx(n.code,{children:`heading`})}),` between a section's heading and its text. A title with one line under it, such as in a card, is `,v.jsx(n.code,{children:`title`}),`.`]}),`
`,v.jsxs(n.li,{children:[v.jsx(n.strong,{children:v.jsx(n.code,{children:`points`})}),` between the points of a list. `,v.jsx(n.code,{children:`List`}),` does this by itself.`]}),`
`,v.jsxs(n.li,{children:[v.jsx(n.strong,{children:v.jsx(n.code,{children:`paragraphs`})}),` between paragraphs: as much as the size of the text, or 0.75 times that in compact and 1.25 times in comfortable. With less, paragraphs run together. With more, they no longer look like one text.`]}),`
`]}),`
`,v.jsxs(n.p,{children:[`Every line in `,v.jsx(n.code,{children:`Text`}),`, `,v.jsx(n.code,{children:`Heading`}),` and `,v.jsx(n.code,{children:`List`}),` is a whole number of 4px steps high, so text of any size stays in step with the gaps.`]}),`
`,v.jsx(l,{of:h}),`
`,v.jsx(n.h2,{id:`what-opens`,children:`What opens`}),`
`,v.jsx(n.p,{children:`A list, menu, calendar, popover or tooltip opens 8px from what it belongs to, at every density. That leaves room for the focus ring, so they read as two things. A submenu stays against its menu, and a right-click menu opens at the pointer.`}),`
`,v.jsx(n.h2,{id:`inside-a-component`,children:`Inside a component`}),`
`,v.jsxs(n.p,{children:[`A component uses `,v.jsx(n.code,{children:`inset`}),` and `,v.jsx(n.code,{children:`gap`}),`, never a step of the scale. A card uses `,v.jsx(n.code,{children:`inset.surface`}),`, not "24px", so another value for `,v.jsx(n.code,{children:`inset.surface`}),` in the token files changes every card and dialog at once. `,v.jsx(n.a,{href:`?path=/docs/foundations-architecture--docs`,children:`Architecture`}),` says how the tiers fit together.`]}),`
`,v.jsx(n.h2,{id:`why-4px`,children:`Why 4px`}),`
`,v.jsx(n.p,{children:`Every distance, height and line of text is counted in 4px.`}),`
`,v.jsxs(n.ul,{children:[`
`,v.jsxs(n.li,{children:[v.jsx(n.strong,{children:`It is fine enough.`}),` With steps of 8px there would be nothing between 8 and 16, and the parts of a button, a tag or a menu need just that.`]}),`
`,v.jsxs(n.li,{children:[v.jsx(n.strong,{children:`It is coarse enough.`}),` With steps of 1px, everyone picks a slightly different number, and nearly the same looks like a mistake.`]}),`
`,v.jsxs(n.li,{children:[v.jsx(n.strong,{children:`Text fits it.`}),` Text of 16px has lines of 24px, so four units and six. Text beside an icon, a button or another column stays in line with it.`]}),`
`,v.jsxs(n.li,{children:[v.jsx(n.strong,{children:`It stays sharp.`}),` Many screens show everything at 125, 150 or 175%. Then 4px becomes 5, 6 or 7 whole pixels, where 2px often ends between two and blurs.`]}),`
`]}),`
`,v.jsx(n.p,{children:`The scale leaves steps out as it grows: 16, 20, 24, then 32. Each is at least a fifth larger than the one before, because people see the difference between 8 and 12, and not between 80 and 84. The half steps, 2, 6 and 10px, are only for the small space inside things.`}),`
`,v.jsx(n.h2,{id:`why-these-distances`,children:`Why these distances`}),`
`,v.jsx(n.p,{children:`People see things that are close as one group, before they read a word. So what matters is how two distances compare, not the size of each.`}),`
`,v.jsxs(n.ul,{children:[`
`,v.jsxs(n.li,{children:[v.jsx(n.strong,{children:`A label is four times closer to its input than to the field above it,`}),` at every density. Nobody wonders which input it names.`]}),`
`,v.jsxs(n.li,{children:[v.jsx(n.strong,{children:`Buttons side by side are as far apart as their focus rings need.`}),` They read as one group, and the ring around one never touches the next.`]}),`
`,v.jsxs(n.li,{children:[v.jsx(n.strong,{children:`The buttons that finish a form are as far below it as its sections are apart.`}),` They belong to the whole form, not to its last field.`]}),`
`,v.jsxs(n.li,{children:[v.jsx(n.strong,{children:`Rows that fill in keep a small gap.`}),` Without it, a hovered row and the picked one beside it become one shape.`]}),`
`,v.jsxs(n.li,{children:[v.jsx(n.strong,{children:`Density changes the size, not the order.`}),` What is closer in compact is closer in comfortable too, so a page keeps its meaning.`]}),`
`]}),`
`,v.jsx(a,{groups:[`gap`,`inset`,`space`]})]})}function _(e={}){let{wrapper:n}={...p(),...e.components};return n?v.jsx(n,{...e,children:v.jsx(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=u(),c(),n(),o(),i(),r(),d(),m()})))()}y();export{_ as default};