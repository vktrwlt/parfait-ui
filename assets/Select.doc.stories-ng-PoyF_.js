import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Tr as e,Xr as t,ot as i,rr as a,vi as o,yr as s}from"./iframe-PVF-oZyb.js";function c(){return l.jsx(a,{label:`Role`,name:`role`,defaultValue:`viewer`,description:`Editors can change projects.`,options:[{value:`viewer`,label:`Viewer`},{value:`editor`,label:`Editor`},{value:`admin`,label:`Admin`}]})}var l;function u(){return(u=n((()=>{i(),l=t()})))()}function d({countries:n}){let[r,t]=f.useState(null);return p.jsxs(e,{gap:`choices`,children:[p.jsx(a,{label:`Country`,value:r,onChange:t,isRequired:!0,placeholder:`Choose a country`,options:n.map(n=>({value:n.code,label:n.name}))}),p.jsxs(s,{size:`label`,color:`muted`,children:[`Picked: `,r??`nothing yet`]})]})}var f,p;function m(){return(m=n((()=>{i(),f=o(),p=t()})))()}var h=r({Controlled:()=>y,Disabled:()=>w,Groups:()=>b,Invalid:()=>S,ReadOnly:()=>C,StartingValue:()=>v,WithDescription:()=>x,__namedExportsOrder:()=>T,default:()=>_}),g,_,v,y,b,x,S,C,w,T;function E(){return(E=n((()=>{i(),u(),m(),g=t(),_={title:`Inputs/Select`,component:a},v={render:()=>g.jsx(c,{})},y={render:()=>g.jsx(d,{countries:[{code:`pt`,name:`Portugal`},{code:`tw`,name:`Taiwan`},{code:`ca`,name:`Canada`}]})},b={render:()=>g.jsx(a,{label:`Role`,defaultValue:`viewer`,options:[{title:`Members`,options:[{value:`viewer`,label:`Can view`},{value:`editor`,label:`Can edit`}]},{title:`Company`,options:[{value:`billing`,label:`Billing`}]}]})},x={render:()=>g.jsx(a,{label:`Role`,defaultValue:`viewer`,description:`You can change it later.`,options:[{value:`viewer`,label:`Can view`},{value:`editor`,label:`Can edit`},{value:`owner`,label:`Owner`}]})},S={render:()=>g.jsx(a,{label:`Role`,isInvalid:!0,defaultValue:`owner`,errorMessage:`A project can have only one owner.`,options:[{value:`viewer`,label:`Can view`},{value:`editor`,label:`Can edit`},{value:`owner`,label:`Owner`}]})},C={render:()=>g.jsx(a,{label:`Role`,isReadOnly:!0,defaultValue:`editor`,options:[{value:`viewer`,label:`Can view`},{value:`editor`,label:`Can edit`}]})},w={render:()=>g.jsx(a,{label:`Role`,isDisabled:!0,defaultValue:`editor`,options:[{value:`viewer`,label:`Can view`},{value:`editor`,label:`Can edit`},{value:`owner`,label:`Owner`}]})},T=[`StartingValue`,`Controlled`,`Groups`,`WithDescription`,`Invalid`,`ReadOnly`,`Disabled`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ render: () => <RoleSelect /> }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <CountrySelect
      countries={[
        { code: "pt", name: "Portugal" },
        { code: "tw", name: "Taiwan" },
        { code: "ca", name: "Canada" },
      ]}
    />
  ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Select
      label="Role"
      defaultValue="viewer"
      options={[
        {
          title: "Members",
          options: [
            { value: "viewer", label: "Can view" },
            { value: "editor", label: "Can edit" },
          ],
        },
        { title: "Company", options: [{ value: "billing", label: "Billing" }] },
      ]}
    />
  ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Select
      label="Role"
      defaultValue="viewer"
      description="You can change it later."
      options={[
        { value: "viewer", label: "Can view" },
        { value: "editor", label: "Can edit" },
        { value: "owner", label: "Owner" },
      ]}
    />
  ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Select
      label="Role"
      isInvalid
      defaultValue="owner"
      errorMessage="A project can have only one owner."
      options={[
        { value: "viewer", label: "Can view" },
        { value: "editor", label: "Can edit" },
        { value: "owner", label: "Owner" },
      ]}
    />
  ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Select
      label="Role"
      isReadOnly
      defaultValue="editor"
      options={[
        { value: "viewer", label: "Can view" },
        { value: "editor", label: "Can edit" },
      ]}
    />
  ),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Select
      label="Role"
      isDisabled
      defaultValue="editor"
      options={[
        { value: "viewer", label: "Can view" },
        { value: "editor", label: "Can edit" },
        { value: "owner", label: "Owner" },
      ]}
    />
  ),
}`,...w.parameters?.docs?.source}}}})))()}export{E as n,h as t};