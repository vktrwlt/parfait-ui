import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Nr as e,Tr as t,Xr as i,dn as a,ot as o,pn as s}from"./iframe-PVF-oZyb.js";function c({restore:n}){return l.jsxs(l.Fragment,{children:[l.jsxs(t,{direction:`row`,gap:`inline`,wrap:!0,children:[l.jsx(e,{onPress:()=>s(`Project saved`),children:`Save`}),l.jsx(e,{appearance:`secondary`,onPress:()=>s(`Project archived`,{tone:`info`,action:{label:`Undo`,onPress:n}}),children:`Archive`}),l.jsx(e,{appearance:`secondary`,onPress:()=>s(`We couldn't send the invite`,{tone:`danger`,description:`Check the address and try again.`}),children:`Invite`})]}),l.jsx(a,{})]})}var l;function u(){return(u=n((()=>{o(),l=i()})))()}var d=r({Danger:()=>v,InAnApp:()=>m,Success:()=>h,Warning:()=>_,WithUndo:()=>g,__namedExportsOrder:()=>y,default:()=>p}),f,p,m,h,g,_,v,y;function b(){return(b=n((()=>{o(),u(),f=i(),p={title:`Feedback/Toaster`,component:a,decorators:[(n,{viewMode:r,name:e})=>f.jsxs(f.Fragment,{children:[f.jsx(n,{}),r===`story`&&e!==`In An App`&&f.jsx(a,{})]})]},m={tags:[`!autodocs`],render:()=>f.jsx(c,{restore:()=>{}})},h={render:()=>f.jsx(e,{appearance:`secondary`,onPress:()=>s(`Project saved`),children:`Save`})},g={render:()=>f.jsx(e,{appearance:`secondary`,onPress:()=>s(`Project archived`,{tone:`info`,action:{label:`Undo`,onPress:()=>{}}}),children:`Archive`})},_={render:()=>f.jsx(e,{appearance:`secondary`,onPress:()=>s(`2 of 40 rows were skipped`,{tone:`warning`,description:`They had no name.`}),children:`Import`})},v={render:()=>f.jsx(e,{appearance:`secondary`,onPress:()=>s(`We couldn't send the invite`,{tone:`danger`,description:`Check the address and try again.`}),children:`Invite`})},y=[`InAnApp`,`Success`,`WithUndo`,`Warning`,`Danger`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ tags: ["!autodocs"], render: () => <SaveAndArchive restore={() => {}} /> }`,...m.parameters?.docs?.source},description:{story:"Not on the docs page: it brings a second `Toaster`.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Button appearance="secondary" onPress={() => toast("Project saved")}>
      Save
    </Button>
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Button appearance="secondary" onPress={() => toast("Project archived", { tone: "info", action: { label: "Undo", onPress: () => {} } })}>
      Archive
    </Button>
  ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Button appearance="secondary" onPress={() => toast("2 of 40 rows were skipped", { tone: "warning", description: "They had no name." })}>
      Import
    </Button>
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Button appearance="secondary" onPress={() => toast("We couldn't send the invite", { tone: "danger", description: "Check the address and try again." })}>
      Invite
    </Button>
  ),
}`,...v.parameters?.docs?.source}}}})))()}export{b as n,d as t};