import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Jn as e,Nr as t,Tr as i,Xr as a,ot as o,pr as s,st as c,vi as l}from"./iframe-PVF-oZyb.js";function u({isRequired:n,defaultValue:r}){return d.jsx(e,{label:`Teams`,name:`teams`,isRequired:n,defaultValue:r,description:`They can all open this project.`,options:[{title:`Product`,options:[{value:`design`,label:`Design`},{value:`engineering`,label:`Engineering`}]},{title:`Business`,options:[{value:`finance`,label:`Finance`},{value:`sales`,label:`Sales`}]}]})}var d;function f(){return(f=n((()=>{o(),d=a()})))()}function p({labels:n}){let[r,t]=m.useState(n.slice(0,2));return h.jsxs(i,{gap:`choices`,maxWidth:`sm`,children:[h.jsx(e,{label:`Labels`,value:r,onChange:t,options:n.map(n=>({value:n,label:n}))}),h.jsx(i,{direction:`row`,gap:`inline`,wrap:!0,children:r.map(n=>h.jsx(s,{children:n},n))})]})}var m,h;function g(){return(g=n((()=>{o(),m=l(),h=a()})))()}var _=r({Controlled:()=>x,Disabled:()=>E,Groups:()=>b,Invalid:()=>w,ReadOnly:()=>T,Required:()=>S,Simple:()=>C,__namedExportsOrder:()=>D,default:()=>y}),v,y,b,x,S,C,w,T,E,D;function O(){return(O=n((()=>{o(),f(),v=a(),g(),y={title:`Inputs/MultiSelect`,component:e},b={render:()=>v.jsx(u,{})},x={render:()=>v.jsx(p,{labels:[`Bug`,`Design`,`Urgent`,`Needs a second pair of eyes`]})},S={render:()=>v.jsx(c,{onSubmit:n=>n.preventDefault(),actions:v.jsx(t,{type:`submit`,children:`Send`}),children:v.jsx(u,{isRequired:!0})})},C={render:()=>v.jsx(e,{label:`Teams`,defaultValue:[`design`],placeholder:`Pick teams`,options:[{value:`design`,label:`Design`},{value:`sales`,label:`Sales`},{value:`support`,label:`Support`}]})},w={render:()=>v.jsx(e,{label:`Teams`,isInvalid:!0,defaultValue:[`design`,`sales`,`support`],placeholder:`Pick teams`,errorMessage:`Pick two teams at most.`,options:[{value:`design`,label:`Design`},{value:`sales`,label:`Sales`},{value:`support`,label:`Support`}]})},T={render:()=>v.jsx(e,{label:`Teams`,isReadOnly:!0,defaultValue:[`design`,`sales`],options:[{value:`design`,label:`Design`},{value:`sales`,label:`Sales`}]})},E={render:()=>v.jsx(e,{label:`Teams`,isDisabled:!0,defaultValue:[`design`],placeholder:`Pick teams`,options:[{value:`design`,label:`Design`},{value:`sales`,label:`Sales`},{value:`support`,label:`Support`}]})},D=[`Groups`,`Controlled`,`Required`,`Simple`,`Invalid`,`ReadOnly`,`Disabled`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ render: () => <TeamsSelect /> }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ render: () => <LabelsSelect labels={["Bug", "Design", "Urgent", "Needs a second pair of eyes"]} /> }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Form onSubmit={(event) => event.preventDefault()} actions={<Button type="submit">Send</Button>}>
      <TeamsSelect isRequired />
    </Form>
  ),
}`,...S.parameters?.docs?.source},description:{story:`Submitted empty: the browser's message shows in our style.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => (
    <MultiSelect
      label="Teams"
      defaultValue={["design"]}
      placeholder="Pick teams"
      options={[
        { value: "design", label: "Design" },
        { value: "sales", label: "Sales" },
        { value: "support", label: "Support" },
      ]}
    />
  ),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => (
    <MultiSelect
      label="Teams"
      isInvalid
      defaultValue={["design", "sales", "support"]}
      placeholder="Pick teams"
      errorMessage="Pick two teams at most."
      options={[
        { value: "design", label: "Design" },
        { value: "sales", label: "Sales" },
        { value: "support", label: "Support" },
      ]}
    />
  ),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => (
    <MultiSelect
      label="Teams"
      isReadOnly
      defaultValue={["design", "sales"]}
      options={[
        { value: "design", label: "Design" },
        { value: "sales", label: "Sales" },
      ]}
    />
  ),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => (
    <MultiSelect
      label="Teams"
      isDisabled
      defaultValue={["design"]}
      placeholder="Pick teams"
      options={[
        { value: "design", label: "Design" },
        { value: "sales", label: "Sales" },
        { value: "support", label: "Support" },
      ]}
    />
  ),
}`,...E.parameters?.docs?.source}}}})))()}export{O as n,_ as t};