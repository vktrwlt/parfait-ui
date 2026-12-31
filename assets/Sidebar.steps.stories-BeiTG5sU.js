import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Xr as t,bi as e,ot as r,pt as i,yi as a}from"./iframe-PVF-oZyb.js";var o,s,c,l,u,d,f;function p(){return(p=n((()=>{a(),r(),o=t(),e(),{expect:s,screen:c,waitFor:l}=__STORYBOOK_MODULE_TEST__,u={title:`Steps/Sidebar`,component:i,parameters:{layout:`fullscreen`}},d={globals:{viewport:{value:`mobile1`}},render:()=>o.jsx(i,{"aria-label":`Main`,title:`Acme`,items:[{label:`Projects`,href:`#projects`,icon:o.jsx(`svg`,{})}],children:`Page`}),play:async({canvas:n,userEvent:t})=>{await s(c.queryByRole(`link`,{name:`Projects`})).toBeNull(),await t.click(n.getByRole(`button`,{name:/sidebar|menu/i}));let e=await c.findByRole(`link`,{name:`Projects`});await Promise.all(document.getAnimations().map(n=>n.finished));let r=c.getByRole(`navigation`,{name:`Main`});await s(getComputedStyle(r.parentElement).padding).toBe(`0px`);let i=e.getBoundingClientRect().left-r.getBoundingClientRect().left;await s(i).toBeCloseTo(parseFloat(getComputedStyle(r).paddingLeft),1),document.addEventListener(`click`,n=>n.preventDefault(),{capture:!0,once:!0}),await t.click(e),await l(()=>s(c.queryByRole(`dialog`)).toBeNull())}},f=[`OnAPhone`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  globals: { viewport: { value: "mobile1" } },
  render: () => (
    <Sidebar aria-label="Main" title="Acme" items={[{ label: "Projects", href: "#projects", icon: <svg /> }]}>
      Page
    </Sidebar>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(screen.queryByRole("link", { name: "Projects" })).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: /sidebar|menu/i }));
    const link = await screen.findByRole("link", { name: "Projects" });
    // As people do, once it stands still.
    await Promise.all(document.getAnimations().map((animation) => animation.finished));
    // The space around it is that of the column on a wide screen, not the larger one of a dialog.
    const sidebar = screen.getByRole("navigation", { name: "Main" });
    await expect(getComputedStyle(sidebar.parentElement!).padding).toBe("0px");
    // From the sidebar's own edge, because it may still be sliding in.
    const inset = link.getBoundingClientRect().left - sidebar.getBoundingClientRect().left;
    await expect(inset).toBeCloseTo(parseFloat(getComputedStyle(sidebar).paddingLeft), 1);
    // An app's router changes the page by itself.
    document.addEventListener("click", (event) => event.preventDefault(), { capture: true, once: true });
    await userEvent.click(link);
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  },
}`,...d.parameters?.docs?.source},description:{story:`On a phone it opens over the page, and goes once a link is followed.`,...d.parameters?.docs?.description}}}})))()}p();export{d as OnAPhone,f as __namedExportsOrder,u as default};