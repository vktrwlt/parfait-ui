import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Cr as e,Dr as f,Nr as i,On as a,Xr as o,jr as s,lr as c,ot as l,st as u}from"./iframe-PVF-oZyb.js";import{n as d,t}from"./form-LEf9Elve.js";function p({save:n}){return m.jsxs(u,{onSubmit:r=>{r.preventDefault(),n(new FormData(r.currentTarget))},actions:m.jsxs(m.Fragment,{children:[m.jsx(i,{type:`submit`,children:`Save`}),m.jsx(i,{type:`reset`,appearance:`ghost`,children:`Start over`})]}),children:[m.jsxs(a,{legend:`Company`,description:`As it is written on invoices.`,children:[m.jsx(s,{label:`Name`,name:`company`,isRequired:!0,autoComplete:`organization`}),m.jsxs(e,{columns:2,gap:`fields`,children:[m.jsx(s,{label:`Postcode`,name:`postcode`,autoComplete:`postal-code`}),m.jsx(s,{label:`City`,name:`city`,autoComplete:`address-level2`})]})]}),m.jsxs(a,{legend:`Contact`,children:[m.jsx(s,{label:`Email`,name:`email`,type:`email`,isRequired:!0,autoComplete:`email`,description:`We send invoices here.`}),m.jsx(c,{name:`news`,children:`Send me product news`})]})]})}var m;function h(){return(h=n((()=>{l(),m=o()})))()}var g=r({Sections:()=>b,Short:()=>y,WithCancel:()=>x,__namedExportsOrder:()=>S,default:()=>v}),_,v,y,b,x,S;function C(){return(C=n((()=>{l(),h(),d(),_=o(),v={title:`Inputs/Form`,component:u},y={render:()=>_.jsx(t,{signUp:async()=>{}})},b={render:()=>_.jsx(f,{maxWidth:`md`,children:_.jsx(p,{save:()=>{}})})},x={render:()=>_.jsx(u,{onSubmit:n=>n.preventDefault(),actions:_.jsxs(_.Fragment,{children:[_.jsx(i,{type:`submit`,children:`Save`}),_.jsx(i,{appearance:`ghost`,children:`Cancel`})]}),children:_.jsx(s,{label:`Project name`,name:`name`,defaultValue:`Harbor`})})},S=[`Short`,`Sections`,`WithCancel`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ render: () => <SignUpForm signUp={async () => {}} /> }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Box maxWidth="md">
      <CompanyForm save={() => {}} />
    </Box>
  ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Form
      onSubmit={(event) => event.preventDefault()}
      actions={
        <>
          <Button type="submit">Save</Button>
          <Button appearance="ghost">Cancel</Button>
        </>
      }
    >
      <Field label="Project name" name="name" defaultValue="Harbor" />
    </Form>
  ),
}`,...x.parameters?.docs?.source}}}})))()}export{C as n,g as t};