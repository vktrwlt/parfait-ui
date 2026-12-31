import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Dr as e,Xr as t,ot as i,yr as a,yt as o}from"./iframe-PVF-oZyb.js";function s(n){return c.jsx(e,{border:`default`,radius:`lg`,style:{height:280},children:c.jsxs(o,{"aria-label":`Width of the list`,defaultSize:35,minSize:25,maxSize:60,onResizeEnd:n.onResizeEnd,children:[c.jsx(e,{padding:4,children:c.jsx(a,{weight:`bold`,children:`Messages`})}),c.jsx(e,{padding:4,children:c.jsx(a,{children:`Pick a message to read it here.`})})]})})}var c;function l(){return(l=n((()=>{i(),c=t()})))()}var u=r({Horizontal:()=>p,Vertical:()=>m,__namedExportsOrder:()=>h,default:()=>f}),d,f,p,m,h;function g(){return(g=n((()=>{i(),l(),d=t(),f={title:`Layout/Resizable`,component:o,parameters:{layout:`padded`}},p={render:()=>d.jsx(s,{})},m={render:()=>d.jsx(`div`,{style:{height:280},children:d.jsxs(o,{"aria-label":`Height of the top`,orientation:`vertical`,children:[d.jsx(e,{padding:4,children:`Top`}),d.jsx(e,{padding:4,children:`Bottom`})]})})},h=[`Horizontal`,`Vertical`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ render: () => <MailLayout /> }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ height: 280 }}>
      <Resizable aria-label="Height of the top" orientation="vertical">
        <Box padding={4}>Top</Box>
        <Box padding={4}>Bottom</Box>
      </Resizable>
    </div>
  ),
}`,...m.parameters?.docs?.source}}}})))()}export{g as n,u as t};