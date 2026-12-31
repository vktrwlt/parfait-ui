import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Nr as e,Tr as t,Wn as i,Xr as a,ot as o,st as s}from"./iframe-PVF-oZyb.js";function c(){return l.jsxs(t,{gap:`fields`,maxWidth:`sm`,children:[l.jsx(i,{label:`Seats`,name:`seats`,defaultValue:5,minValue:1,maxValue:50,description:`Up to 50.`}),l.jsx(i,{label:`Budget`,name:`budget`,isRequired:!0,minValue:0,formatOptions:{style:`currency`,currency:`EUR`},placeholder:`€0.00`})]})}var l;function u(){return(u=n((()=>{o(),l=a()})))()}var d=r({CountAndPrice:()=>m,Currency:()=>_,Disabled:()=>x,Invalid:()=>y,Limits:()=>g,Percent:()=>v,ReadOnly:()=>b,Required:()=>h,__namedExportsOrder:()=>S,default:()=>p}),f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=n((()=>{o(),u(),f=a(),p={title:`Inputs/NumberField`,component:i},m={render:()=>f.jsx(c,{})},h={render:()=>f.jsxs(s,{onSubmit:n=>n.preventDefault(),actions:f.jsx(e,{type:`submit`,children:`Send`}),children:[f.jsx(c,{}),f.jsx(i,{label:`Old seats`,isDisabled:!0,defaultValue:3})]})},g={render:()=>f.jsx(i,{label:`Guests`,defaultValue:2,minValue:1,maxValue:8,description:`1 to 8.`})},_={render:()=>f.jsx(i,{label:`Budget`,defaultValue:1200,formatOptions:{style:`currency`,currency:`EUR`}})},v={render:()=>f.jsx(i,{label:`Discount`,defaultValue:.2,step:.05,formatOptions:{style:`percent`}})},y={render:()=>f.jsx(i,{label:`Guests`,isInvalid:!0,defaultValue:40,errorMessage:`The room holds 30 people.`})},b={render:()=>f.jsx(i,{label:`Seats in your plan`,isReadOnly:!0,defaultValue:12})},x={render:()=>f.jsx(i,{label:`Seats`,isDisabled:!0,defaultValue:3})},S=[`CountAndPrice`,`Required`,`Limits`,`Currency`,`Percent`,`Invalid`,`ReadOnly`,`Disabled`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ render: () => <OrderFields /> }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Form onSubmit={(event) => event.preventDefault()} actions={<Button type="submit">Send</Button>}>
      <OrderFields />
      <NumberField label="Old seats" isDisabled defaultValue={3} />
    </Form>
  ),
}`,...h.parameters?.docs?.source},description:{story:`Submitted empty, and switched off.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <NumberField label="Guests" defaultValue={2} minValue={1} maxValue={8} description="1 to 8." />,
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <NumberField label="Budget" defaultValue={1200} formatOptions={{ style: "currency", currency: "EUR" }} />,
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <NumberField label="Discount" defaultValue={0.2} step={0.05} formatOptions={{ style: "percent" }} />,
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <NumberField label="Guests" isInvalid defaultValue={40} errorMessage="The room holds 30 people." />,
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <NumberField label="Seats in your plan" isReadOnly defaultValue={12} />,
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <NumberField label="Seats" isDisabled defaultValue={3} />,
}`,...x.parameters?.docs?.source}}}})))()}export{C as n,d as t};