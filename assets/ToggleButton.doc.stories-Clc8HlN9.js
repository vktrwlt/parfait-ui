import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Kr as e,Tr as t,Xr as i,Yr as a,Yt as o,ot as s,vi as c}from"./iframe-PVF-oZyb.js";function l(n){return u.jsxs(o,{isSelected:n.isFavorite,onChange:n.onChange,children:[u.jsx(e,{}),`Favorite`]})}var u;function d(){return(d=n((()=>{a(),s(),u=i()})))()}var f=r({Disabled:()=>v,Ghost:()=>b,Secondary:()=>y,Selected:()=>_,Sizes:()=>x,WithIcon:()=>g,__namedExportsOrder:()=>S,default:()=>h}),p,m,h,g,_,v,y,b,x,S;function C(){return(C=n((()=>{s(),p=c(),d(),m=i(),h={title:`Inputs/ToggleButton`,component:o},g={render:function(){let[n,r]=p.useState(!1);return m.jsx(l,{isFavorite:n,onChange:r})}},_={render:()=>m.jsxs(t,{direction:`row`,gap:`inline`,wrap:!0,children:[m.jsx(o,{defaultSelected:!0,children:`Pin`}),m.jsx(o,{appearance:`ghost`,defaultSelected:!0,children:`Bold`})]})},v={render:()=>m.jsxs(t,{direction:`row`,gap:`inline`,wrap:!0,children:[m.jsx(o,{isDisabled:!0,children:`Off`}),m.jsx(o,{isDisabled:!0,defaultSelected:!0,children:`On`})]})},y={render:()=>m.jsx(o,{defaultSelected:!0,children:`Pin`})},b={render:()=>m.jsx(o,{appearance:`ghost`,defaultSelected:!0,children:`Bold`})},x={render:()=>m.jsxs(t,{direction:`row`,gap:`inline`,align:`center`,wrap:!0,children:[m.jsx(o,{size:`sm`,children:`Small`}),m.jsx(o,{size:`md`,children:`Medium`}),m.jsx(o,{size:`lg`,children:`Large`})]})},S=[`WithIcon`,`Selected`,`Disabled`,`Secondary`,`Ghost`,`Sizes`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [on, setOn] = useState(false);
    return <FavoriteButton isFavorite={on} onChange={setOn} />;
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack direction="row" gap="inline" wrap>
      <ToggleButton defaultSelected>Pin</ToggleButton>
      <ToggleButton appearance="ghost" defaultSelected>
        Bold
      </ToggleButton>
    </Stack>
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack direction="row" gap="inline" wrap>
      <ToggleButton isDisabled>Off</ToggleButton>
      <ToggleButton isDisabled defaultSelected>
        On
      </ToggleButton>
    </Stack>
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <ToggleButton defaultSelected>Pin</ToggleButton>,
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ToggleButton appearance="ghost" defaultSelected>
      Bold
    </ToggleButton>
  ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Stack direction="row" gap="inline" align="center" wrap>
      <ToggleButton size="sm">Small</ToggleButton>
      <ToggleButton size="md">Medium</ToggleButton>
      <ToggleButton size="lg">Large</ToggleButton>
    </Stack>
  ),
}`,...x.parameters?.docs?.source}}}})))()}export{C as n,f as t};