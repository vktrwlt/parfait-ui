import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,E as n,T as s,Xr as i,k as c,n as l,r}from"./iframe-PVF-oZyb.js";import{a,o}from"./Tokens-nXoL58AG.js";import{n as u,r as d}from"./Box.doc.stories-Bs_ez7tr.js";function f(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return m.jsxs(m.Fragment,{children:[m.jsx(s,{title:`Foundations/Shape and depth`}),`
`,m.jsx(n.h1,{id:`shape-and-depth`,children:`Shape and depth`}),`
`,m.jsx(n.p,{children:`Corners, shadows and edges say what a thing is for, so they come from a few names.`}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.strong,{children:`Corners:`}),` `,m.jsx(n.code,{children:`control`}),` for things to press or type in. `,m.jsx(n.code,{children:`surface`}),` for things that hold others. `,m.jsx(n.code,{children:`item`}),` for rows in a popup. `,m.jsx(n.code,{children:`round`}),` for pills. A shape inside another never has the larger corner.`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.strong,{children:`Depth:`}),` `,m.jsx(n.code,{children:`sm`}),` for what rests on the page, `,m.jsx(n.code,{children:`md`}),` for menus, popovers and tooltips, `,m.jsx(n.code,{children:`lg`}),` for dialogs. Nothing else casts a shadow.`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.strong,{children:`Edges:`}),` white and tinted surfaces get a 1px border, so they hold up on any background.`]}),`
`]}),`
`,m.jsx(a,{groups:[`zIndex`]}),`
`,m.jsxs(n.p,{children:[m.jsx(n.strong,{children:`For a sticky part of your own,`}),` take `,m.jsx(n.code,{children:`header`}),` for the bar at the top of the app, and `,m.jsx(n.code,{children:`sticky`}),` for everything else that stays. Our components set the other two. In code they are in `,m.jsx(n.code,{children:`core`}),`, and in CSS `,m.jsx(n.code,{children:`var(--parfait-z-index-header)`}),`:`]}),`
`,m.jsx(l,{of:u}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.strong,{children:`Give it a background,`}),` or what scrolls by shows through.`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.strong,{children:`Keep it low.`}),` On a phone it takes room from the page all the time.`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.strong,{children:`Don't let it hide what has the focus.`}),` With `,m.jsx(n.code,{children:`scroll-padding-top`}),` on what scrolls, as high as the header, the browser keeps a focused field below it.`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.strong,{children:`If it doesn't stay,`}),` look at the elements around it. One with `,m.jsx(n.code,{children:`overflow: hidden`}),` or `,m.jsx(n.code,{children:`auto`}),` is where it sticks, instead of the page.`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.strong,{children:`Inside one component,`}),` 1 or 2 is enough to put a part above its neighbour.`]}),`
`]}),`
`,m.jsx(n.h2,{id:`why-these-sizes`,children:`Why these sizes`}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.strong,{children:`Controls share three heights.`}),` Buttons and inputs take `,m.jsx(n.code,{children:`controlSm`}),`, `,m.jsx(n.code,{children:`controlMd`}),` or `,m.jsx(n.code,{children:`controlLg`}),`, so they line up in a row without anyone thinking of it.`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.strong,{children:`Easy to press.`}),` At normal density a control is 44px high, the size that `,m.jsx(n.a,{href:`https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html`,rel:`nofollow`,children:`the strictest level of WCAG`}),` asks for. The smallest of the three, in compact, is 32px. The `,m.jsx(n.a,{href:`https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html`,rel:`nofollow`,children:`usual level`}),` asks for 24.`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.strong,{children:`Small things reach further than they look.`}),` A link in `,m.jsx(n.code,{children:`Breadcrumbs`}),` and a column title that sorts are 20px high, so the space above and below can be pressed too.`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.strong,{children:`Icons are a little larger in comfortable density.`}),` The text beside them keeps its size. They stand level with its letters: a little below the middle of the line, because most letters are small ones.`]}),`
`]}),`
`,m.jsx(n.h2,{id:`how-wide-things-get`,children:`How wide things get`}),`
`,m.jsxs(n.p,{children:[`Five widths, and none follows the density: how much text fits on a line doesn't change with the space around it. `,m.jsx(n.code,{children:`maxWidth`}),` takes them by name, and dialogs, drawers, menus and messages use the same ones. On a narrower screen, all of them shrink.`]}),`
`,m.jsx(a,{groups:[`width`,`radius`,`shadow`,`sizing`,`size`]})]})}function p(e={}){let{wrapper:n}={...t(),...e.components};return n?m.jsx(n,{...e,children:m.jsx(f,{...e})}):f(e)}var m;function h(){return(h=e((()=>{m=i(),c(),n(),r(),o(),d()})))()}h();export{p as default};