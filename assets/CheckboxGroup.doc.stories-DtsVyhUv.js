import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Mn as e,Nr as t,Xr as i,ot as a,st as o}from"./iframe-PVF-oZyb.js";function s({isRequired:n}){return c.jsx(e,{label:`Tell me by`,name:`notify`,defaultValue:n?[]:[`email`],isRequired:n,options:[{value:`email`,label:`Email`},{value:`sms`,label:`Text message`,description:`Your phone company may charge for these.`},{value:`phone`,label:`Phone`}]})}var c;function l(){return(l=n((()=>{a(),c=i()})))()}var u=r({Default:()=>p,Disabled:()=>v,Invalid:()=>g,ReadOnly:()=>_,Required:()=>m,WithDescription:()=>h,__namedExportsOrder:()=>y,default:()=>f}),d,f,p,m,h,g,_,v,y;function b(){return(b=n((()=>{a(),l(),d=i(),f={title:`Inputs/CheckboxGroup`,component:e},p={render:()=>d.jsx(s,{})},m={render:()=>d.jsx(o,{onSubmit:n=>n.preventDefault(),actions:d.jsx(t,{type:`submit`,children:`Send`}),children:d.jsx(s,{isRequired:!0})})},h={render:()=>d.jsx(e,{label:`Notify me by`,description:`You can change this later.`,options:[{value:`email`,label:`Email`},{value:`text`,label:`Text message`}]})},g={render:()=>d.jsx(e,{label:`Notify me by`,isInvalid:!0,errorMessage:`Pick at least one, so we can reach you.`,options:[{value:`email`,label:`Email`},{value:`text`,label:`Text message`}]})},_={render:()=>d.jsx(e,{label:`Notify me by`,isReadOnly:!0,defaultValue:[`email`],options:[{value:`email`,label:`Email`},{value:`text`,label:`Text message`}]})},v={render:()=>d.jsx(e,{label:`Notify me by`,isDisabled:!0,defaultValue:[`email`],options:[{value:`email`,label:`Email`},{value:`text`,label:`Text message`}]})},y=[`Default`,`Required`,`WithDescription`,`Invalid`,`ReadOnly`,`Disabled`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ render: () => <NotifyBy /> }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Form onSubmit={(event) => event.preventDefault()} actions={<Button type="submit">Send</Button>}>
      <NotifyBy isRequired />
    </Form>
  ),
}`,...m.parameters?.docs?.source},description:{story:`Submitted empty: the browser's message shows in our style.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <CheckboxGroup
      label="Notify me by"
      description="You can change this later."
      options={[
        { value: "email", label: "Email" },
        { value: "text", label: "Text message" },
      ]}
    />
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <CheckboxGroup
      label="Notify me by"
      isInvalid
      errorMessage="Pick at least one, so we can reach you."
      options={[
        { value: "email", label: "Email" },
        { value: "text", label: "Text message" },
      ]}
    />
  ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <CheckboxGroup
      label="Notify me by"
      isReadOnly
      defaultValue={["email"]}
      options={[
        { value: "email", label: "Email" },
        { value: "text", label: "Text message" },
      ]}
    />
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <CheckboxGroup
      label="Notify me by"
      isDisabled
      defaultValue={["email"]}
      options={[
        { value: "email", label: "Email" },
        { value: "text", label: "Text message" },
      ]}
    />
  ),
}`,...v.parameters?.docs?.source}}}})))()}export{b as n,u as t};