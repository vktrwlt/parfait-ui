import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Dr as e,Tr as t,Xr as i,ot as a,wn as o}from"./iframe-PVF-oZyb.js";function s(){return c.jsxs(t,{maxWidth:`sm`,children:[c.jsx(o,{label:`Seats`,value:12,maxValue:50,valueLabel:`12 of 50`}),c.jsx(o,{label:`Password strength`,value:90,tone:`success`,valueLabel:`Strong`}),c.jsx(o,{label:`Storage`,value:92,tone:`warning`,valueLabel:`Almost full, 9.2 of 10 GB`}),c.jsx(o,{label:`Monthly limit`,value:100,tone:`danger`,valueLabel:`Reached`})]})}var c;function l(){return(l=n((()=>{a(),c=i()})))()}var u=r({Accent:()=>m,AllTones:()=>p,Danger:()=>_,Success:()=>h,Warning:()=>g,__namedExportsOrder:()=>v,default:()=>f}),d,f,p,m,h,g,_,v;function y(){return(y=n((()=>{a(),l(),d=i(),f={title:`Feedback/Meter`,component:o,parameters:{layout:`padded`}},p={render:()=>d.jsx(s,{})},m={render:()=>d.jsx(e,{style:{width:280},children:d.jsx(o,{label:`Seats`,value:12,maxValue:50,valueLabel:`12 of 50`})})},h={render:()=>d.jsx(e,{style:{width:280},children:d.jsx(o,{label:`Password strength`,value:90,tone:`success`,valueLabel:`Strong`})})},g={render:()=>d.jsx(e,{style:{width:280},children:d.jsx(o,{label:`Storage`,value:92,tone:`warning`,valueLabel:`Almost full`})})},_={render:()=>d.jsx(e,{style:{width:280},children:d.jsx(o,{label:`Monthly limit`,value:100,tone:`danger`,valueLabel:`Reached`})})},v=[`AllTones`,`Accent`,`Success`,`Warning`,`Danger`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ render: () => <Usage /> }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Box style={{ width: 280 }}>
      <Meter label="Seats" value={12} maxValue={50} valueLabel="12 of 50" />
    </Box>
  ),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Box style={{ width: 280 }}>
      <Meter label="Password strength" value={90} tone="success" valueLabel="Strong" />
    </Box>
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Box style={{ width: 280 }}>
      <Meter label="Storage" value={92} tone="warning" valueLabel="Almost full" />
    </Box>
  ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Box style={{ width: 280 }}>
      <Meter label="Monthly limit" value={100} tone="danger" valueLabel="Reached" />
    </Box>
  ),
}`,..._.parameters?.docs?.source}}}})))()}export{y as n,u as t};