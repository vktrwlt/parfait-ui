import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Nr as e,Tr as t,Wr as i,Xr as a,Yr as o,bi as s,ot as c,yi as l}from"./iframe-PVF-oZyb.js";var u=r({Danger:()=>_,Disabled:()=>v,Ghost:()=>g,Pending:()=>y,Primary:()=>m,Secondary:()=>h,Sizes:()=>b,WithIcon:()=>S,__namedExportsOrder:()=>C,default:()=>p}),d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=n((()=>{l(),o(),c(),d=a(),s(),{fn:f}=__STORYBOOK_MODULE_TEST__,p={title:`Inputs/Button`,component:e,args:{children:`Save changes`,onPress:f()},argTypes:{appearance:{control:`inline-radio`,options:[`primary`,`secondary`,`ghost`,`danger`]},size:{control:`inline-radio`,options:[`sm`,`md`,`lg`]},isDisabled:{control:`boolean`},isPending:{control:`boolean`},children:{control:`text`}}},m={},h={args:{appearance:`secondary`}},g={args:{appearance:`ghost`}},_={args:{appearance:`danger`,children:`Delete`}},v={args:{isDisabled:!0}},y={args:{isPending:!0}},b={render:n=>d.jsxs(t,{direction:`row`,gap:`inline`,wrap:!0,children:[d.jsx(e,{...n,size:`sm`,children:`Small`}),d.jsx(e,{...n,size:`md`,children:`Medium`}),d.jsx(e,{...n,size:`lg`,children:`Large`})]})},x=d.jsx(i,{}),S={render:n=>d.jsxs(t,{direction:`row`,gap:`inline`,wrap:!0,children:[d.jsxs(e,{...n,children:[x,` Add item`]}),d.jsx(e,{...n,appearance:`secondary`,"aria-label":`Add item`,children:x})]})},C=[`Primary`,`Secondary`,`Ghost`,`Danger`,`Disabled`,`Pending`,`Sizes`,`WithIcon`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ args: { appearance: "secondary" } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { appearance: "ghost" } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ args: { appearance: "danger", children: "Delete" } }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ args: { isDisabled: true } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ args: { isPending: true } }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Stack direction="row" gap="inline" wrap>
      <Button {...args} size="sm">
        Small
      </Button>
      <Button {...args} size="md">
        Medium
      </Button>
      <Button {...args} size="lg">
        Large
      </Button>
    </Stack>
  ),
}`,...b.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Stack direction="row" gap="inline" wrap>
      <Button {...args}>{plus} Add item</Button>
      <Button {...args} appearance="secondary" aria-label="Add item">
        {plus}
      </Button>
    </Stack>
  ),
}`,...S.parameters?.docs?.source}}}})))()}export{w as n,u as t};