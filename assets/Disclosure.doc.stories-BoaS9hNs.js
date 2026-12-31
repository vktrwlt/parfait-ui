import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Xr as e,ot as t,vn as i,yr as a}from"./iframe-PVF-oZyb.js";function o(){return s.jsx(i.Group,{defaultValue:[`plan`],items:[{value:`plan`,title:`Can I change my plan later?`,content:s.jsx(a,{children:`Yes, at any time. You pay the difference for the rest of the month.`})},{title:`How do I add people?`,content:s.jsx(a,{children:`Open the project, choose Share, and type their email.`})},{title:`Where is my data kept?`,content:s.jsx(a,{children:`In the region you picked when you signed up.`})}]})}var s;function c(){return(c=n((()=>{t(),s=e()})))()}var l=r({Alone:()=>p,Disabled:()=>g,OneAtATime:()=>f,SeveralOpen:()=>m,StartsOpen:()=>h,__namedExportsOrder:()=>_,default:()=>d}),u,d,f,p,m,h,g,_;function v(){return(v=n((()=>{t(),c(),u=e(),d={title:`Surfaces/Disclosure`,component:i,parameters:{layout:`padded`}},f={render:()=>u.jsx(o,{})},p={render:()=>u.jsx(i,{title:`More settings`,children:`Nothing here yet.`})},m={render:()=>u.jsx(i.Group,{allowsMultipleExpanded:!0,defaultValue:[`size`,`care`],items:[{value:`size`,title:`Size`,content:`120 by 60 centimeters.`},{value:`care`,title:`Care`,content:`Wipe with a damp cloth.`}]})},h={render:()=>u.jsx(i,{title:`Details`,defaultExpanded:!0,children:`Sent on 17 December by Ana Silva.`})},g={render:()=>u.jsx(i,{title:`History`,isDisabled:!0,children:`Nothing yet.`})},_=[`OneAtATime`,`Alone`,`SeveralOpen`,`StartsOpen`,`Disabled`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{ render: () => <Questions /> }`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Disclosure title="More settings">Nothing here yet.</Disclosure>,
}`,...p.parameters?.docs?.source},description:{story:`One by itself.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Disclosure.Group
      allowsMultipleExpanded
      defaultValue={["size", "care"]}
      items={[
        { value: "size", title: "Size", content: "120 by 60 centimeters." },
        { value: "care", title: "Care", content: "Wipe with a damp cloth." },
      ]}
    />
  ),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Disclosure title="Details" defaultExpanded>
      Sent on 17 December by Ana Silva.
    </Disclosure>
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Disclosure title="History" isDisabled>
      Nothing yet.
    </Disclosure>
  ),
}`,...g.parameters?.docs?.source}}}})))()}export{v as n,l as t};