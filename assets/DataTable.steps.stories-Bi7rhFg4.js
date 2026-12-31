import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Nr as t,Xr as n,bi as r,dt as i,kr as a,ot as o,tr as s,vi as c,yi as l}from"./iframe-PVF-oZyb.js";function u(){let[e,n]=d.useState(v),[r,o]=d.useState();return f.jsxs(f.Fragment,{children:[f.jsx(i,{"aria-label":`Projects`,rows:e,getKey:e=>e,columns:[{id:`name`,title:`Name`,value:e=>e,isRowHeader:!0},{id:`actions`,title:`Actions`,cell:e=>f.jsx(s,{trigger:f.jsx(t,{"aria-label":`Actions for ${e}`,children:`Actions`}),items:[{label:`Delete`,tone:`danger`,onAction:()=>n(t=>t.filter(t=>t!==e))}]})}],isSelectable:!0,selectionActions:e=>f.jsx(t,{appearance:`danger`,onPress:()=>o(e),children:`Delete ticked`})}),f.jsx(a,{title:`Delete them?`,role:`alertdialog`,isOpen:!!r,onOpenChange:()=>o(void 0),actions:f.jsx(t,{appearance:`danger`,slot:`close`,onPress:()=>n(e=>e.filter(e=>!r?.includes(e))),children:`Yes, delete`}),children:`You can't undo this.`})]})}var d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{l(),o(),d=c(),f=n(),r(),{expect:p,screen:m,waitFor:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Steps/DataTable`,component:i,parameters:{layout:`padded`}},v=[`Harbor`,`Quay`,`Pier`,`Marina`],y={render:()=>f.jsx(u,{}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`checkbox`,{name:`Select Quay`})),await t.click(e.getByRole(`button`,{name:`Delete ticked`})),await t.click(await m.findByRole(`button`,{name:`Yes, delete`})),await h(()=>p(m.queryByRole(`alertdialog`)).toBeNull()),await h(()=>p(e.getByRole(`checkbox`,{name:`Select all`})).toHaveFocus()),await p(e.queryByRole(`row`,{name:/Quay/})).toBeNull()}},b={render:()=>f.jsx(u,{}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Actions for Quay`})),await t.click(await m.findByRole(`menuitem`,{name:`Delete`})),await h(()=>p(e.getByRole(`button`,{name:`Actions for Pier`})).toHaveFocus()),await t.click(e.getByRole(`button`,{name:`Actions for Marina`})),await t.click(await m.findByRole(`menuitem`,{name:`Delete`})),await h(()=>p(e.getByRole(`button`,{name:`Actions for Pier`})).toHaveFocus())}},x={globals:{viewport:{value:`mobile1`}},render:()=>f.jsx(u,{}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`table`).parentElement;await p(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth);let r=e.getByRole(`row`,{name:/Quay/});await p(g(r).getByRole(`rowheader`,{name:`Quay`})).toBeVisible();let[i,a]=[g(r).getByRole(`checkbox`),g(r).getByRole(`button`)];await p(a.getBoundingClientRect().right).toBeLessThanOrEqual(innerWidth),await p(a.getBoundingClientRect().top).toBeLessThan(i.closest(`label`).getBoundingClientRect().bottom),await t.click(e.getByRole(`button`,{name:`Name`})),await p(e.getByRole(`columnheader`,{name:`Name`})).toHaveAttribute(`aria-sort`,`ascending`),await p(e.getByRole(`columnheader`,{name:`Actions`})).toBeInTheDocument()}},S={render:()=>f.jsx(u,{}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`checkbox`,{name:`Select Quay`})),await t.click(e.getByRole(`button`,{name:`Delete ticked`})),await t.keyboard(`{Escape}`),await h(()=>p(e.getByRole(`button`,{name:`Delete ticked`})).toHaveFocus())}},C=[`FocusAfterDeletingTicked`,`FocusAfterDeletingOne`,`OnAPhone`,`FocusLeftAlone`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <Boats />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("checkbox", { name: "Select Quay" }));
    await userEvent.click(canvas.getByRole("button", { name: "Delete ticked" }));
    await userEvent.click(await screen.findByRole("button", { name: "Yes, delete" }));
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
    await waitFor(() => expect(canvas.getByRole("checkbox", { name: "Select all" })).toHaveFocus());
    await expect(canvas.queryByRole("row", { name: /Quay/ })).toBeNull();
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <Boats />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Actions for Quay" }));
    await userEvent.click(await screen.findByRole("menuitem", { name: "Delete" }));
    // The row that took its place.
    await waitFor(() => expect(canvas.getByRole("button", { name: "Actions for Pier" })).toHaveFocus());
    await userEvent.click(canvas.getByRole("button", { name: "Actions for Marina" }));
    await userEvent.click(await screen.findByRole("menuitem", { name: "Delete" }));
    // It was the last one, so the row before it.
    await waitFor(() => expect(canvas.getByRole("button", { name: "Actions for Pier" })).toHaveFocus());
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  globals: { viewport: { value: "mobile1" } },
  render: () => <Boats />,
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByRole("table").parentElement!;
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
    const row = canvas.getByRole("row", { name: /Quay/ });
    await expect(within(row).getByRole("rowheader", { name: "Quay" })).toBeVisible();
    const [tick, button] = [within(row).getByRole("checkbox"), within(row).getByRole("button")];
    await expect(button.getBoundingClientRect().right).toBeLessThanOrEqual(innerWidth);
    await expect(button.getBoundingClientRect().top).toBeLessThan(tick.closest("label")!.getBoundingClientRect().bottom);
    await userEvent.click(canvas.getByRole("button", { name: "Name" }));
    await expect(canvas.getByRole("columnheader", { name: "Name" })).toHaveAttribute("aria-sort", "ascending");
    await expect(canvas.getByRole("columnheader", { name: "Actions" })).toBeInTheDocument();
  },
}`,...x.parameters?.docs?.source},description:{story:`Nothing is off to the side, and it is still a table for screen readers.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <Boats />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("checkbox", { name: "Select Quay" }));
    await userEvent.click(canvas.getByRole("button", { name: "Delete ticked" }));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(canvas.getByRole("button", { name: "Delete ticked" })).toHaveFocus());
  },
}`,...S.parameters?.docs?.source}}}})))()}w();export{b as FocusAfterDeletingOne,y as FocusAfterDeletingTicked,S as FocusLeftAlone,x as OnAPhone,C as __namedExportsOrder,_ as default};