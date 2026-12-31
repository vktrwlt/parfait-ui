import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Cr as e,Xr as t,_r as i,jr as a,ot as o,xr as s,yr as c}from"./iframe-PVF-oZyb.js";function l({plans:n}){return u.jsx(e,{columns:{base:1,sm:2,lg:3},children:n.map(n=>u.jsxs(s,{gap:`title`,children:[u.jsx(i,{level:3,children:n.name}),u.jsxs(c,{color:`muted`,children:[n.price,` a month`]})]},n.name))})}var u;function d(){return(d=n((()=>{o(),u=t()})))()}var f=r({EqualColumns:()=>g,FieldsSideBySide:()=>_,PerScreen:()=>h,__namedExportsOrder:()=>v,default:()=>m}),p,m,h,g,_,v;function y(){return(y=n((()=>{o(),d(),p=t(),m={title:`Layout/Grid`,component:e},h={render:()=>p.jsx(l,{plans:[{name:`Free`,price:`$0`},{name:`Team`,price:`$12`},{name:`Company`,price:`$40`}]})},g={render:()=>p.jsxs(e,{columns:3,gap:`content`,children:[p.jsx(s,{children:p.jsx(c,{children:`12 open`})}),p.jsx(s,{children:p.jsx(c,{children:`4 late`})}),p.jsx(s,{children:p.jsx(c,{children:`31 done`})})]})},_={render:()=>p.jsxs(e,{columns:{base:1,sm:2},gap:`fields`,children:[p.jsx(a,{label:`First name`}),p.jsx(a,{label:`Last name`})]})},v=[`PerScreen`,`EqualColumns`,`FieldsSideBySide`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Plans
      plans={[
        { name: "Free", price: "$0" },
        { name: "Team", price: "$12" },
        { name: "Company", price: "$40" },
      ]}
    />
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Grid columns={3} gap="content">
      <Card>
        <Text>12 open</Text>
      </Card>
      <Card>
        <Text>4 late</Text>
      </Card>
      <Card>
        <Text>31 done</Text>
      </Card>
    </Grid>
  ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Grid columns={{ base: 1, sm: 2 }} gap="fields">
      <Field label="First name" />
      <Field label="Last name" />
    </Grid>
  ),
}`,..._.parameters?.docs?.source}}}})))()}export{h as n,y as r,f as t};