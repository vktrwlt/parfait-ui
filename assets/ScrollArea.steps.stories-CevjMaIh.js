import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Xr as t,_t as e,bi as r,ot as i,yi as a,yr as o}from"./iframe-PVF-oZyb.js";var s,c,l,u,d,f;function p(){return(p=n((()=>{a(),i(),s=t(),r(),{expect:c,waitFor:l}=__STORYBOOK_MODULE_TEST__,u={title:`Steps/ScrollArea`,component:e},d={render:()=>s.jsx(`div`,{"data-testid":`room`,style:{width:300,height:400},children:s.jsx(e,{"aria-label":`Terms`,size:`fill`,children:s.jsx(o,{children:`Read this before you start. `.repeat(20)})})}),play:async({canvas:n})=>{await c(n.queryByRole(`group`,{name:`Terms`})).toBeNull(),n.getByTestId(`room`).style.height=`100px`,await l(()=>c(n.getByRole(`group`,{name:`Terms`})).toHaveAttribute(`tabindex`,`0`)),n.getByTestId(`room`).style.height=`400px`,await l(()=>c(n.queryByRole(`group`,{name:`Terms`})).toBeNull())}},f=[`StopsOnlyWhenItScrolls`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div data-testid="room" style={{ width: 300, height: 400 }}>
      <ScrollArea aria-label="Terms" size="fill">
        <Text>{"Read this before you start. ".repeat(20)}</Text>
      </ScrollArea>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("group", { name: "Terms" })).toBeNull();
    canvas.getByTestId("room").style.height = "100px";
    await waitFor(() => expect(canvas.getByRole("group", { name: "Terms" })).toHaveAttribute("tabindex", "0"));
    canvas.getByTestId("room").style.height = "400px";
    await waitFor(() => expect(canvas.queryByRole("group", { name: "Terms" })).toBeNull());
  },
}`,...d.parameters?.docs?.source},description:{story:`The keyboard only stops at it while there is something to scroll.`,...d.parameters?.docs?.description}}}})))()}p();export{d as StopsOnlyWhenItScrolls,f as __namedExportsOrder,u as default};