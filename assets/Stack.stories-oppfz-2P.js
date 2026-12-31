import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Tr as u,Xr as e,ot as c,xr as i}from"./iframe-PVF-oZyb.js";import{n as a,r}from"./Stack.doc.stories-BHmXT2Xo.js";import{n as s,o}from"./playground-BTf9xbni.js";import{n as l,t}from"./grouped-BMvVb_cG.js";var d,f,p,m,h,g;function _(){return(_=n((()=>{c(),s(),l(),r(),d=e(),f={title:`Layout/Stack`,component:u},p=o(`Stack`,{args:{gap:`Not set`,direction:`Not set`},off:{children:`it holds anything.`},render:n=>d.jsx(u,{...n,children:[`One`,`Two`,`Three`].map(n=>d.jsx(i,{padding:4,children:n},n))})}),m=t(a,`Stack`,`Direction`),h=t(a,`Stack`,`Arrangement`),g=[`Playground`,`Direction`,`Arrangement`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`playground("Stack", {
  args: { gap: "Not set", direction: "Not set" },
  off: { children: "it holds anything." },
  render: (props) => (
    <Stack {...props}>
      {["One", "Two", "Three"].map((text) => (
        <Card key={text} padding={4}>
          {text}
        </Card>
      ))}
    </Stack>
  ),
})`,...p.parameters?.docs?.source},description:{story:`Every prop, with a control.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`grouped(doc, "Stack", "Direction")`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`grouped(doc, "Stack", "Arrangement")`,...h.parameters?.docs?.source}}}})))()}_();export{h as Arrangement,m as Direction,p as Playground,g as __namedExportsOrder,f as default};