import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Dr as e,In as t,Rn as i,Tr as a,Xr as o,jr as s,ot as c}from"./iframe-PVF-oZyb.js";function l({isRequired:n,isDisabled:r}){return u.jsx(t,{label:`Starts at`,name:`start`,defaultValue:`09:30`,minValue:`08:00`,maxValue:`18:00`,isRequired:n,isDisabled:r,description:`During opening hours.`})}var u;function d(){return(d=n((()=>{c(),u=o()})))()}var f=r({Default:()=>h,Disabled:()=>g,Hours24:()=>_,InForm:()=>v,Invalid:()=>x,Limits:()=>y,ReadOnly:()=>S,Required:()=>b,__namedExportsOrder:()=>C,default:()=>m}),p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=n((()=>{c(),d(),p=o(),m={title:`Inputs/TimeField`,component:t},h={render:()=>p.jsx(l,{})},g={render:()=>p.jsx(l,{isDisabled:!0})},_={name:`24 Hours`,render:()=>p.jsx(t,{label:`Departure`,defaultValue:`09:30`,hourCycle:24})},v={render:()=>p.jsx(e,{maxWidth:`sm`,children:p.jsxs(a,{gap:`fields`,children:[p.jsx(i,{label:`Day`,defaultValue:`2026-12-24`}),p.jsx(l,{}),p.jsx(s,{label:`Notes`})]})})},y={render:()=>p.jsx(t,{label:`Visit`,minValue:`09:00`,maxValue:`17:00`,description:`We are open from 9 to 5.`})},b={render:()=>p.jsx(t,{label:`Start`,isRequired:!0})},x={render:()=>p.jsx(t,{label:`Visit`,isInvalid:!0,defaultValue:`19:00`,errorMessage:`We close at 5. Pick an earlier time.`})},S={render:()=>p.jsx(t,{label:`Departure`,isReadOnly:!0,defaultValue:`09:30`})},C=[`Default`,`Disabled`,`Hours24`,`InForm`,`Limits`,`Required`,`Invalid`,`ReadOnly`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ render: () => <StartTime /> }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ render: () => <StartTime isDisabled /> }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "24 Hours",
  render: () => <TimeField label="Departure" defaultValue="09:30" hourCycle={24} />,
}`,..._.parameters?.docs?.source},description:{story:"Shows 12 or 24 hours, as the person's language does, unless `hourCycle` says which.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Box maxWidth="sm">
      <Stack gap="fields">
        <DatePicker label="Day" defaultValue="2026-12-24" />
        <StartTime />
        <Field label="Notes" />
      </Stack>
    </Box>
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <TimeField label="Visit" minValue="09:00" maxValue="17:00" description="We are open from 9 to 5." />,
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <TimeField label="Start" isRequired />,
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <TimeField label="Visit" isInvalid defaultValue="19:00" errorMessage="We close at 5. Pick an earlier time." />,
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <TimeField label="Departure" isReadOnly defaultValue="09:30" />,
}`,...S.parameters?.docs?.source}}}})))()}export{w as n,f as t};