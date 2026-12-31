import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Ir as e,Nr as t,Tr as i,Xr as a,Yr as o,gn as s,ot as c}from"./iframe-PVF-oZyb.js";function l({onCopy:n,isOpen:r}){return u.jsx(s,{trigger:u.jsx(t,{appearance:`secondary`,"aria-label":`Copy link`,onPress:n,children:u.jsx(e,{})}),defaultOpen:r,children:`Copy link`})}var u;function d(){return(d=n((()=>{o(),c(),u=a()})))()}var f=r({OnAnIcon:()=>h,Open:()=>g,Placements:()=>v,WithShortcut:()=>_,__namedExportsOrder:()=>y,default:()=>m}),p,m,h,g,_,v,y;function b(){return(b=n((()=>{c(),d(),p=a(),m={title:`Surfaces/Tooltip`,component:s},h={render:()=>p.jsx(l,{onCopy:()=>{}})},g={tags:[`!autodocs`],render:()=>p.jsx(l,{onCopy:()=>{},isOpen:!0})},_={render:()=>p.jsx(s,{trigger:p.jsx(t,{appearance:`secondary`,children:`Search`}),children:`Press Ctrl K`})},v={render:()=>p.jsxs(i,{direction:`row`,gap:`inline`,align:`center`,wrap:!0,children:[p.jsx(s,{trigger:p.jsx(t,{appearance:`secondary`,children:`Top`}),placement:`top`,children:`Opens here`}),p.jsx(s,{trigger:p.jsx(t,{appearance:`secondary`,children:`Bottom`}),placement:`bottom`,children:`Opens here`}),p.jsx(s,{trigger:p.jsx(t,{appearance:`secondary`,children:`Start`}),placement:`start`,children:`Opens here`}),p.jsx(s,{trigger:p.jsx(t,{appearance:`secondary`,children:`End`}),placement:`end`,children:`Opens here`})]})},y=[`OnAnIcon`,`Open`,`WithShortcut`,`Placements`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ render: () => <CopyButton onCopy={() => {}} /> }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ tags: ["!autodocs"], render: () => <CopyButton onCopy={() => {}} isOpen /> }`,...g.parameters?.docs?.source},description:{story:`Not on the docs page, where it would cover what is above it.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <Tooltip trigger={<Button appearance="secondary">Search</Button>}>Press Ctrl K</Tooltip>,
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack direction="row" gap="inline" align="center" wrap>
      <Tooltip trigger={<Button appearance="secondary">Top</Button>} placement="top">
        Opens here
      </Tooltip>
      <Tooltip trigger={<Button appearance="secondary">Bottom</Button>} placement="bottom">
        Opens here
      </Tooltip>
      <Tooltip trigger={<Button appearance="secondary">Start</Button>} placement="start">
        Opens here
      </Tooltip>
      <Tooltip trigger={<Button appearance="secondary">End</Button>} placement="end">
        Opens here
      </Tooltip>
    </Stack>
  ),
}`,...v.parameters?.docs?.source}}}})))()}export{b as n,f as t};