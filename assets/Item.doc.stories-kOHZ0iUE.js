import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Nr as e,Tr as p,Tt as i,Xr as a,Yr as o,ot as s,pr as c,sn as l,xr as u,zr as d}from"./iframe-PVF-oZyb.js";import{n as f,t}from"./pressable-CJD8v79g.js";function m(n){return h.jsx(u,{maxWidth:`sm`,children:h.jsx(p,{as:`ul`,dividers:!0,children:g.map(({name:r,role:p})=>h.jsx(i,{as:`li`,title:r,media:h.jsx(l,{name:r,isDecorative:!0}),actions:h.jsx(e,{size:`sm`,appearance:`secondary`,"aria-label":`Remove ${r}`,onPress:()=>n.onRemove(r),children:`Remove`}),children:p},r))})})}var h,g;function _(){return(_=n((()=>{s(),h=a(),g=[{name:`Ana Silva`,role:`Owner`},{name:`Ben Okafor`,role:`Can edit`},{name:`Chiara Lombardi-Fitzgerald`,role:`Can view, until the end of the year`}]})))()}function v(){return y.jsxs(p,{maxWidth:`sm`,gap:`choices`,children:[y.jsx(i,{appearance:`outline`,href:`/projects/harbor`,title:`Harbor`,media:y.jsx(d,{}),actions:y.jsx(c,{tone:`success`,children:`On time`}),children:`Changed 2 hours ago`}),y.jsx(i,{appearance:`outline`,href:`/projects/quay`,title:`Quay`,media:y.jsx(d,{}),actions:y.jsx(c,{tone:`warning`,children:`Late`}),children:`Changed last week`})]})}var y;function b(){return(b=n((()=>{o(),s(),y=a()})))()}var x=r({Links:()=>T,List:()=>w,Outline:()=>D,PressableList:()=>E,WithMedia:()=>O,__namedExportsOrder:()=>k,default:()=>C}),S,C,w,T,E,D,O,k;function A(){return(A=n((()=>{s(),_(),b(),f(),S=a(),C={title:`Data display/Item`,component:i,parameters:{layout:`padded`}},w={render:()=>S.jsx(m,{onRemove:()=>{}})},T={render:()=>S.jsx(v,{})},E={render:()=>S.jsx(t,{onOpen:()=>{}})},D={render:()=>S.jsx(i,{appearance:`outline`,title:`Calendar`,actions:S.jsx(e,{size:`sm`,appearance:`secondary`,children:`Disconnect`}),children:`Connected as ana@example.com`})},O={render:()=>S.jsx(i,{title:`Ana Silva`,media:S.jsx(l,{name:`Ana Silva`,isDecorative:!0}),children:`Owner`})},k=[`List`,`Links`,`PressableList`,`Outline`,`WithMedia`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ render: () => <PeopleItems onRemove={() => {}} /> }`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{ render: () => <ProjectLinks /> }`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ render: () => <ReportItems onOpen={() => {}} /> }`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Item
      appearance="outline"
      title="Calendar"
      actions={
        <Button size="sm" appearance="secondary">
          Disconnect
        </Button>
      }
    >
      Connected as ana@example.com
    </Item>
  ),
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Item title="Ana Silva" media={<Avatar name="Ana Silva" isDecorative />}>
      Owner
    </Item>
  ),
}`,...O.parameters?.docs?.source}}}})))()}export{A as n,x as t};