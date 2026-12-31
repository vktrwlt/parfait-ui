import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Mn as e,Nr as t,Tr as i,Xr as a,mn as o,ot as s,yr as c}from"./iframe-PVF-oZyb.js";function l(){return u.jsxs(o,{trigger:u.jsx(t,{appearance:`secondary`,children:`Filter`}),"aria-label":`Filter projects`,children:[u.jsx(e,{label:`Status`,defaultValue:[`active`],options:[{value:`active`,label:`Active`},{value:`paused`,label:`Paused`},{value:`done`,label:`Done`}]}),u.jsx(i,{direction:`row`,justify:`end`,children:u.jsx(t,{slot:`close`,size:`sm`,children:`Close`})})]})}var u;function d(){return(d=n((()=>{s(),u=a()})))()}var f=r({Explanation:()=>g,Filters:()=>h,Placements:()=>_,__namedExportsOrder:()=>v,default:()=>m}),p,m,h,g,_,v;function y(){return(y=n((()=>{s(),d(),p=a(),m={title:`Surfaces/Popover`,component:o},h={render:()=>p.jsx(l,{})},g={render:()=>p.jsx(o,{trigger:p.jsx(t,{appearance:`ghost`,children:`How is this counted?`}),"aria-label":`How seats are counted`,children:p.jsx(c,{children:`Everyone who signed in during the last 30 days takes one seat.`})})},_={render:()=>p.jsxs(i,{direction:`row`,gap:`inline`,align:`center`,wrap:!0,children:[p.jsx(o,{trigger:p.jsx(t,{appearance:`secondary`,children:`Bottom start`}),"aria-label":`bottom start`,placement:`bottom start`,children:p.jsx(c,{children:`Opens here.`})}),p.jsx(o,{trigger:p.jsx(t,{appearance:`secondary`,children:`Bottom`}),"aria-label":`bottom`,placement:`bottom`,children:p.jsx(c,{children:`Opens here.`})}),p.jsx(o,{trigger:p.jsx(t,{appearance:`secondary`,children:`Bottom end`}),"aria-label":`bottom end`,placement:`bottom end`,children:p.jsx(c,{children:`Opens here.`})}),p.jsx(o,{trigger:p.jsx(t,{appearance:`secondary`,children:`Top start`}),"aria-label":`top start`,placement:`top start`,children:p.jsx(c,{children:`Opens here.`})}),p.jsx(o,{trigger:p.jsx(t,{appearance:`secondary`,children:`Top`}),"aria-label":`top`,placement:`top`,children:p.jsx(c,{children:`Opens here.`})}),p.jsx(o,{trigger:p.jsx(t,{appearance:`secondary`,children:`Top end`}),"aria-label":`top end`,placement:`top end`,children:p.jsx(c,{children:`Opens here.`})})]})},v=[`Filters`,`Explanation`,`Placements`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ render: () => <StatusFilter /> }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Popover trigger={<Button appearance="ghost">How is this counted?</Button>} aria-label="How seats are counted">
      <Text>Everyone who signed in during the last 30 days takes one seat.</Text>
    </Popover>
  ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack direction="row" gap="inline" align="center" wrap>
      <Popover trigger={<Button appearance="secondary">Bottom start</Button>} aria-label="bottom start" placement="bottom start">
        <Text>Opens here.</Text>
      </Popover>
      <Popover trigger={<Button appearance="secondary">Bottom</Button>} aria-label="bottom" placement="bottom">
        <Text>Opens here.</Text>
      </Popover>
      <Popover trigger={<Button appearance="secondary">Bottom end</Button>} aria-label="bottom end" placement="bottom end">
        <Text>Opens here.</Text>
      </Popover>
      <Popover trigger={<Button appearance="secondary">Top start</Button>} aria-label="top start" placement="top start">
        <Text>Opens here.</Text>
      </Popover>
      <Popover trigger={<Button appearance="secondary">Top</Button>} aria-label="top" placement="top">
        <Text>Opens here.</Text>
      </Popover>
      <Popover trigger={<Button appearance="secondary">Top end</Button>} aria-label="top end" placement="top end">
        <Text>Opens here.</Text>
      </Popover>
    </Stack>
  ),
}`,..._.parameters?.docs?.source}}}})))()}export{y as n,f as t};