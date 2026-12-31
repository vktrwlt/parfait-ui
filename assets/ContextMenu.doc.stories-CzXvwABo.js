import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Xr as e,ot as t,xr as i,yr as a,zt as o}from"./iframe-PVF-oZyb.js";function s(n){return c.jsx(o,{"aria-label":`Actions for Harbor`,items:[{label:`Rename`,shortcut:`F2`,onAction:n.onRename},{label:`See history`,href:`/projects/1/history`},`separator`,{label:`Delete`,tone:`danger`,onAction:n.onDelete}],children:c.jsxs(i,{gap:`title`,children:[c.jsx(a,{weight:`bold`,children:`Harbor`}),c.jsx(a,{color:`muted`,children:`Right-click for actions`})]})})}var c;function l(){return(l=n((()=>{t(),c=e()})))()}var u=r({Groups:()=>m,OnACard:()=>p,__namedExportsOrder:()=>h,default:()=>f}),d,f,p,m,h;function g(){return(g=n((()=>{t(),l(),d=e(),f={title:`Navigation/ContextMenu`,component:o},p={render:()=>d.jsx(s,{onRename:()=>{},onDelete:()=>{}})},m={render:()=>d.jsx(o,{"aria-label":`Harbor.pdf`,items:[{title:`File`,items:[{label:`Open`},{label:`Download`}]},{title:`Share`,items:[{label:`Copy link`}]}],children:d.jsx(i,{children:d.jsx(a,{children:`Harbor.pdf`})})})},h=[`OnACard`,`Groups`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ render: () => <ProjectCard onRename={() => {}} onDelete={() => {}} /> }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ContextMenu
      aria-label="Harbor.pdf"
      items={[
        { title: "File", items: [{ label: "Open" }, { label: "Download" }] },
        { title: "Share", items: [{ label: "Copy link" }] },
      ]}
    >
      <Card>
        <Text>Harbor.pdf</Text>
      </Card>
    </ContextMenu>
  ),
}`,...m.parameters?.docs?.source}}}})))()}export{g as n,u as t};