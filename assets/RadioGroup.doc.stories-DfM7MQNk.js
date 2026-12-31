import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Xr as e,ar as t,ot as i}from"./iframe-PVF-oZyb.js";function a(){return o.jsx(t,{label:`Delivery`,name:`delivery`,defaultValue:`standard`,description:`Express costs a little more.`,options:[{value:`standard`,label:`Standard, 3 to 5 days`},{value:`express`,label:`Express, tomorrow`},{value:`pickup`,label:`Pick up in store`,isDisabled:!0}]})}var o;function s(){return(s=n((()=>{i(),o=e()})))()}function c(){return l.jsx(t,{label:`Who can see it?`,name:`visibility`,defaultValue:`team`,options:[{value:`team`,label:`Team`,description:`Everyone on your team can open and edit it.`},{value:`private`,label:`Private`,description:`Only you can open it.`}]})}var l;function u(){return(u=n((()=>{i(),l=e()})))()}var d=r({Default:()=>m,Descriptions:()=>h,Disabled:()=>y,DisabledOption:()=>b,Invalid:()=>_,ReadOnly:()=>v,Required:()=>g,__namedExportsOrder:()=>x,default:()=>p}),f,p,m,h,g,_,v,y,b,x;function S(){return(S=n((()=>{i(),s(),u(),f=e(),p={title:`Inputs/RadioGroup`,component:t},m={render:()=>f.jsx(a,{})},h={render:()=>f.jsx(c,{})},g={render:()=>f.jsx(t,{label:`Plan`,isRequired:!0,description:`You can change it later.`,options:[{value:`free`,label:`Free`},{value:`team`,label:`Team`}]})},_={render:()=>f.jsx(t,{label:`Plan`,isInvalid:!0,errorMessage:`Pick a plan to go on.`,options:[{value:`free`,label:`Free`},{value:`team`,label:`Team`}]})},v={render:()=>f.jsx(t,{label:`Plan`,isReadOnly:!0,defaultValue:`team`,options:[{value:`free`,label:`Free`},{value:`team`,label:`Team`}]})},y={render:()=>f.jsx(t,{label:`Plan`,isDisabled:!0,defaultValue:`team`,options:[{value:`free`,label:`Free`},{value:`team`,label:`Team`}]})},b={render:()=>f.jsx(t,{label:`Delivery`,defaultValue:`post`,options:[{value:`post`,label:`Post`},{value:`pickup`,label:`Pick up`,isDisabled:!0,description:`Closed until January`}]})},x=[`Default`,`Descriptions`,`Required`,`Invalid`,`ReadOnly`,`Disabled`,`DisabledOption`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ render: () => <Delivery /> }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ render: () => <Visibility /> }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <RadioGroup
      label="Plan"
      isRequired
      description="You can change it later."
      options={[
        { value: "free", label: "Free" },
        { value: "team", label: "Team" },
      ]}
    />
  ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <RadioGroup
      label="Plan"
      isInvalid
      errorMessage="Pick a plan to go on."
      options={[
        { value: "free", label: "Free" },
        { value: "team", label: "Team" },
      ]}
    />
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <RadioGroup
      label="Plan"
      isReadOnly
      defaultValue="team"
      options={[
        { value: "free", label: "Free" },
        { value: "team", label: "Team" },
      ]}
    />
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <RadioGroup
      label="Plan"
      isDisabled
      defaultValue="team"
      options={[
        { value: "free", label: "Free" },
        { value: "team", label: "Team" },
      ]}
    />
  ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <RadioGroup
      label="Delivery"
      defaultValue="post"
      options={[
        { value: "post", label: "Post" },
        { value: "pickup", label: "Pick up", isDisabled: true, description: "Closed until January" },
      ]}
    />
  ),
}`,...b.parameters?.docs?.source}}}})))()}export{S as n,d as t};