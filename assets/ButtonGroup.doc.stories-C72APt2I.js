import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Nr as e,Ur as t,Wr as i,Xr as a,Yr as o,Zt as s,ot as c,tr as l}from"./iframe-PVF-oZyb.js";function u(n){return d.jsxs(s,{"aria-label":`Move the dates`,children:[d.jsx(e,{appearance:`secondary`,onPress:()=>n.onMove(-7),children:`Back a week`}),d.jsx(e,{appearance:`secondary`,onPress:()=>n.onMove(0),children:`Today`}),d.jsx(e,{appearance:`secondary`,onPress:()=>n.onMove(7),children:`Forward a week`})]})}var d;function f(){return(f=n((()=>{c(),d=a()})))()}function p(n){return m.jsxs(s,{"aria-label":`Save`,children:[m.jsx(e,{onPress:n.onSave,children:`Save`}),m.jsx(l,{trigger:m.jsx(e,{"aria-label":`More ways to save`}),items:[{label:`Save a copy`,onAction:n.onSaveCopy},{label:`Download as PDF`,href:`/projects/1.pdf`}]})]})}var m;function h(){return(h=n((()=>{c(),m=a()})))()}var g=r({Icons:()=>x,Joined:()=>y,SplitButton:()=>b,__namedExportsOrder:()=>S,default:()=>v}),_,v,y,b,x,S;function C(){return(C=n((()=>{o(),c(),f(),h(),_=a(),v={title:`Inputs/ButtonGroup`,component:s},y={render:()=>_.jsx(u,{onMove:()=>{}})},b={render:()=>_.jsx(p,{onSave:()=>{},onSaveCopy:()=>{}})},x={render:()=>_.jsxs(s,{"aria-label":`Zoom`,children:[_.jsx(e,{appearance:`secondary`,"aria-label":`Zoom out`,children:_.jsx(t,{})}),_.jsx(e,{appearance:`secondary`,"aria-label":`Zoom in`,children:_.jsx(i,{})})]})},S=[`Joined`,`SplitButton`,`Icons`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ render: () => <RangeButtons onMove={() => {}} /> }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ render: () => <SaveButton onSave={() => {}} onSaveCopy={() => {}} /> }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ButtonGroup aria-label="Zoom">
      <Button appearance="secondary" aria-label="Zoom out">
        <IconMinus />
      </Button>
      <Button appearance="secondary" aria-label="Zoom in">
        <IconPlus />
      </Button>
    </ButtonGroup>
  ),
}`,...x.parameters?.docs?.source}}}})))()}export{C as n,g as t};