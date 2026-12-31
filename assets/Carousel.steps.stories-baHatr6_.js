import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Xr as t,bi as e,ot as r,xr as i,xt as a,yi as o,yr as s}from"./iframe-PVF-oZyb.js";var c,l,u,d,f,p,m,h,g,_;function v(){return(v=n((()=>{o(),r(),c=t(),e(),{expect:l,waitFor:u}=__STORYBOOK_MODULE_TEST__,d=[`Harbor`,`Quay`,`Lighthouse`].map(n=>c.jsx(i,{children:c.jsx(s,{children:n})},n)),f={title:`Steps/Carousel`,component:a,parameters:{layout:`padded`},args:{"aria-label":`Places`,items:d}},p=async({canvas:n,userEvent:t})=>{let[e,r,i]=[n.getByRole(`status`),n.getByRole(`button`,{name:`Previous`}),n.getByRole(`button`,{name:`Next`})],a=n.getByRole(`list`),o=n=>u(()=>l(e).toHaveTextContent(n),{timeout:3e3});await o(`1 of 3`),await l(r).toBeDisabled(),await t.click(i),await o(`2 of 3`),await t.click(i),await o(`3 of 3`),await u(()=>l(i).toBeDisabled()),await u(()=>l(a).toHaveFocus()),await t.click(r),await o(`2 of 3`),await l(i).toBeEnabled()},m={play:p},h={render:n=>c.jsx(`div`,{dir:`rtl`,children:c.jsx(a,{...n})}),play:p},g={args:{itemsPerView:2},play:async({canvas:n,userEvent:t})=>{let e=t=>u(()=>l(n.getByRole(`status`)).toHaveTextContent(t),{timeout:3e3});await e(`1–2 of 3`),await t.click(n.getByRole(`button`,{name:`Next`})),await e(`2–3 of 3`)}},_=[`ThereAndBack`,`RightToLeft`,`SeveralAtOnce`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ play: thereAndBack }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div dir="rtl">
      <Carousel {...args} />
    </div>
  ),
  play: thereAndBack,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { itemsPerView: 2 },
  play: async ({ canvas, userEvent }) => {
    const says = (text: string) => waitFor(() => expect(canvas.getByRole("status")).toHaveTextContent(text), { timeout: 3000 });
    await says("1–2 of 3");
    await userEvent.click(canvas.getByRole("button", { name: "Next" }));
    await says("2–3 of 3");
  },
}`,...g.parameters?.docs?.source}}}})))()}v();export{h as RightToLeft,g as SeveralAtOnce,m as ThereAndBack,_ as __namedExportsOrder,f as default};