import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Dr as t,Tr as i,Xr as a,ot as o}from"./iframe-PVF-oZyb.js";function s({isDisabled:n}){return c.jsxs(i,{maxWidth:`sm`,children:[c.jsx(e,{label:`Volume`,name:`volume`,defaultValue:40,isDisabled:n}),c.jsx(e,{label:`Speed`,defaultValue:1,minValue:.5,maxValue:2,step:.25,formatOptions:{style:`percent`}})]})}var c;function l(){return(l=n((()=>{o(),c=a()})))()}var u=r({Default:()=>p,Disabled:()=>h,ReadOnly:()=>m,Steps:()=>g,Units:()=>_,__namedExportsOrder:()=>v,default:()=>f}),d,f,p,m,h,g,_,v;function y(){return(y=n((()=>{o(),l(),d=a(),f={title:`Inputs/Slider`,component:e,parameters:{layout:`padded`}},p={render:()=>d.jsx(s,{})},m={render:()=>d.jsx(e,{label:`Volume`,isReadOnly:!0,defaultValue:40})},h={render:()=>d.jsx(s,{isDisabled:!0})},g={render:()=>d.jsx(t,{style:{width:280},children:d.jsx(e,{label:`Text size`,defaultValue:16,minValue:12,maxValue:24,step:4})})},_={render:()=>d.jsx(t,{style:{width:280},children:d.jsx(e,{label:`Distance`,defaultValue:5,minValue:1,maxValue:50,formatOptions:{style:`unit`,unit:`kilometer`}})})},v=[`Default`,`ReadOnly`,`Disabled`,`Steps`,`Units`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ render: () => <SoundSettings /> }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <Slider label="Volume" isReadOnly defaultValue={40} />,
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ render: () => <SoundSettings isDisabled /> }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Box style={{ width: 280 }}>
      <Slider label="Text size" defaultValue={16} minValue={12} maxValue={24} step={4} />
    </Box>
  ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Box style={{ width: 280 }}>
      <Slider label="Distance" defaultValue={5} minValue={1} maxValue={50} formatOptions={{ style: "unit", unit: "kilometer" }} />
    </Box>
  ),
}`,..._.parameters?.docs?.source}}}})))()}export{y as n,u as t};