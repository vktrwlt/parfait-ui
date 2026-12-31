import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dr as _,Nr as h,Xn as g,Xr as m,ai as a,bi as o,mn as s,ot as c,ri as l,si as u,xr as d,yi as f,yr as p}from"./iframe-PVF-oZyb.js";import{i,n,r,t}from"./ownTokens-BU583W7V.js";var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{f(),c(),r(),a(),v=m(),o(),{expect:y,screen:b}=__STORYBOOK_MODULE_TEST__,{defineTokens:x,TokenStyles:S}=n({prefix:`orders`}),C=x(`planner`,{bg:{shift:{light:i.accent50,dark:i.accent900}},fg:{shift:{light:i.accent700,dark:i.accent300}},size:{between:t.gap.content}}),w=Object.keys(u).at(-1),T={title:`Steps/Own tokens`},E=({name:e})=>v.jsxs(v.Fragment,{children:[v.jsx(S,{of:C}),v.jsx(_,{bg:C.bg.shift,"data-testid":`${e} prop`,children:v.jsx(p,{color:C.fg.shift,children:e})}),v.jsx(`div`,{"data-testid":`${e} variable`,style:{background:`var(--orders-planner-bg-shift)`,padding:`var(--orders-planner-size-between)`},children:e})]}),D=e=>`rgb(${[1,3,5].map(_=>parseInt(e.slice(_,_+2),16)).join(`, `)})`,O=(e,_)=>getComputedStyle(b.getByTestId(`${e} ${_}`)),k={globals:{theme:`light`,brand:l,density:`normal`},render:()=>v.jsxs(v.Fragment,{children:[v.jsx(E,{name:`page`}),v.jsx(g,{theme:`dark`,children:v.jsx(E,{name:`dark`})}),v.jsxs(g,{brand:w,density:`compact`,children:[v.jsx(E,{name:`section`}),v.jsx(s,{trigger:v.jsx(h,{children:`Open`}),"aria-label":`Shift`,children:v.jsx(E,{name:`popover`})})]})]}),play:async({canvas:e,userEvent:_})=>{await _.click(e.getByRole(`button`,{name:`Open`})),await b.findByRole(`dialog`);let[h,g]=[u[l],u[w]];for(let[e,_]of[[`page`,h.accent50],[`dark`,h.accent900],[`section`,g.accent50],[`popover`,g.accent50]])for(let h of[`prop`,`variable`])await y(O(e,h).backgroundColor,`${e}, as a ${h}`).toBe(D(_));await y(O(`section`,`variable`).paddingTop).not.toBe(O(`page`,`variable`).paddingTop),await y(O(`popover`,`variable`).paddingTop).toBe(O(`section`,`variable`).paddingTop)}},A=[`:root`,`:root, [data-theme], [data-brand], [data-density]`,`html:root:root`].flatMap(e=>[``,` !important`].map(_=>`${e} { ${[`bg-primary: red`,`raw-accent600: red`,`raw-blue50: red`,`inset-surface: 1px`,`radius-surface: 1px`,`card-radius: 1px`,`button-bg-primary: red`].map(e=>`--parfait-${e}${_}`).join(`; `)} }`)),j={render:()=>v.jsxs(v.Fragment,{children:[v.jsx(d,{"data-testid":`page card`,children:v.jsx(h,{children:`Save`})}),v.jsx(g,{brand:w,theme:`dark`,density:`compact`,children:v.jsx(d,{"data-testid":`section card`,children:v.jsx(h,{children:`Send`})})})]}),play:async({canvas:e})=>{let _=()=>[...e.getAllByRole(`button`),...e.getAllByTestId(/card/)].map(e=>{let{backgroundColor:_,padding:h,borderRadius:g}=getComputedStyle(e);return{backgroundColor:_,padding:h,borderRadius:g}}),h=_();for(let e of A){let g=document.head.appendChild(Object.assign(document.createElement(`style`),{textContent:e}));try{await y(_(),e).toEqual(h)}finally{g.remove()}}}},M=[`Everywhere`,`TheThemeStays`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  globals: { theme: "light", brand: defaultBrand, density: "normal" },
  render: () => (
    <>
      <Shift name="page" />
      <Provider theme="dark">
        <Shift name="dark" />
      </Provider>
      <Provider brand={other} density="compact">
        <Shift name="section" />
        <Popover trigger={<Button>Open</Button>} aria-label="Shift">
          <Shift name="popover" />
        </Popover>
      </Provider>
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open" }));
    await screen.findByRole("dialog");
    const [first, second] = [palettes[defaultBrand], palettes[other]];
    for (const [name, color] of [
      ["page", first.accent50],
      ["dark", first.accent900],
      ["section", second.accent50],
      ["popover", second.accent50],
    ] as const)
      for (const way of ["prop", "variable"]) await expect(look(name, way).backgroundColor, \`\${name}, as a \${way}\`).toBe(rgb(color));
    await expect(look("section", "variable").paddingTop).not.toBe(look("page", "variable").paddingTop);
    await expect(look("popover", "variable").paddingTop).toBe(look("section", "variable").paddingTop);
  },
}`,...k.parameters?.docs?.source},description:{story:`In CSS, a variable keeps the value of the place where it is set. So sections and what opens in them are the ones that can go wrong.`,...k.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => (
    <>
      <Card data-testid="page card">
        <Button>Save</Button>
      </Card>
      <Provider brand={other} theme="dark" density="compact">
        <Card data-testid="section card">
          <Button>Send</Button>
        </Card>
      </Provider>
    </>
  ),
  play: async ({ canvas }) => {
    const all = () =>
      [...canvas.getAllByRole("button"), ...canvas.getAllByTestId(/card/)].map((element) => {
        const { backgroundColor, padding, borderRadius } = getComputedStyle(element);
        return { backgroundColor, padding, borderRadius };
      });
    const before = all();
    for (const css of tries) {
      const sheet = document.head.appendChild(Object.assign(document.createElement("style"), { textContent: css }));
      try {
        await expect(all(), css).toEqual(before);
      } finally {
        sheet.remove();
      }
    }
  },
}`,...j.parameters?.docs?.source}}}})))()}N();export{k as Everywhere,j as TheThemeStays,M as __namedExportsOrder,T as default};