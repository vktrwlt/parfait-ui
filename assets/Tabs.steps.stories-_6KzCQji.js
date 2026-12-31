import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Nr as t,Xr as n,bi as r,bn as i,ot as a,vi as o,yi as s}from"./iframe-PVF-oZyb.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{s(),a(),c=o(),l=n(),r(),{expect:u,waitFor:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Steps/Tabs`,component:i,args:{"aria-label":`Month`,items:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`].map(e=>({value:e,label:e,content:`Plans for ${e}`}))},render:e=>l.jsx(`div`,{style:{width:360},children:l.jsx(i,{...e})})},m=(e,t)=>e.querySelector(`[data-side="${t}"] button`),h=(e,t)=>{let n=f(e).getByRole(`tab`,{name:t}).getBoundingClientRect(),r=f(e).getByRole(`tablist`).getBoundingClientRect(),[i,a]=[m(e,`left`)?.getBoundingClientRect().right??r.left,m(e,`right`)?.getBoundingClientRect().left??r.right];return n.left>=i-1&&n.right<=a+1},g={play:async({canvas:e,canvasElement:t,userEvent:n})=>{await d(()=>u(m(t,`right`)).not.toBeNull()),await u(m(t,`left`)).toBeNull(),await n.click(m(t,`right`)),await d(()=>u(m(t,`left`)).not.toBeNull()),await u(e.getByRole(`tab`,{selected:!0})).toHaveTextContent(`January`),await d(()=>u(h(t,`January`)).toBe(!1)),await n.click(m(t,`left`)),await d(()=>u(m(t,`left`)).toBeNull(),{timeout:3e3}),await u(h(t,`January`)).toBe(!0)}},_=async({canvas:e,canvasElement:t,userEvent:n})=>{await n.click(e.getByRole(`tab`,{name:`January`})),await n.keyboard(`{End}`),await u(e.getByRole(`tab`,{selected:!0})).toHaveTextContent(`September`),await d(()=>u(h(t,`September`)).toBe(!0),{timeout:3e3}),await n.keyboard(`{Home}`),await d(()=>u(h(t,`January`)).toBe(!0),{timeout:3e3})},v={play:_},y={render:function(e){let[n,r]=c.useState(`January`);return l.jsxs(`div`,{style:{width:360},children:[l.jsx(t,{onPress:()=>r(`August`),children:`Go to August`}),l.jsx(i,{...e,value:n,onChange:r})]})},play:async({canvas:e,canvasElement:t,userEvent:n})=>{await d(()=>u(h(t,`January`)).toBe(!0)),await n.click(e.getByRole(`button`,{name:`Go to August`})),await d(()=>u(h(t,`August`)).toBe(!0),{timeout:3e3})}},b={render:e=>l.jsx(`div`,{dir:`rtl`,style:{width:360},children:l.jsx(i,{...e})}),play:_},x=[`Arrows`,`LastByKeyboard`,`PickedFromElsewhere`,`RightToLeft`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  play: async ({ canvas, canvasElement: root, userEvent }) => {
    await waitFor(() => expect(arrow(root, "right")).not.toBeNull());
    await expect(arrow(root, "left")).toBeNull();
    await userEvent.click(arrow(root, "right")!);
    await waitFor(() => expect(arrow(root, "left")).not.toBeNull());
    // Looking further along doesn't open another tab.
    await expect(canvas.getByRole("tab", { selected: true })).toHaveTextContent("January");
    await waitFor(() => expect(isInSight(root, "January")).toBe(false));
    await userEvent.click(arrow(root, "left")!);
    await waitFor(() => expect(arrow(root, "left")).toBeNull(), { timeout: 3000 });
    await expect(isInSight(root, "January")).toBe(true);
  },
}`,...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ play: lastByKeyboard }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [month, setMonth] = useState("January");
    return (
      <div style={{ width: 360 }}>
        <Button onPress={() => setMonth("August")}>Go to August</Button>
        <Tabs {...args} value={month} onChange={setMonth} />
      </div>
    );
  },
  play: async ({ canvas, canvasElement: root, userEvent }) => {
    await waitFor(() => expect(isInSight(root, "January")).toBe(true));
    await userEvent.click(canvas.getByRole("button", { name: "Go to August" }));
    await waitFor(() => expect(isInSight(root, "August")).toBe(true), { timeout: 3000 });
  },
}`,...y.parameters?.docs?.source},description:{story:`The browser only scrolls to what has the focus, so here the tabs do it themselves.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div dir="rtl" style={{ width: 360 }}>
      <Tabs {...args} />
    </div>
  ),
  play: lastByKeyboard,
}`,...b.parameters?.docs?.source}}}})))()}S();export{g as Arrows,v as LastByKeyboard,y as PickedFromElsewhere,b as RightToLeft,x as __namedExportsOrder,p as default};