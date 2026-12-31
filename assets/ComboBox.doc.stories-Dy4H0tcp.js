import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Kn as e,Nr as t,Xr as i,ot as a,st as o}from"./iframe-PVF-oZyb.js";function s({cities:n,isRequired:r}){return c.jsx(e,{label:`City`,name:`city`,isRequired:r,placeholder:`Start typing`,description:`Where the team meets.`,options:n.map(n=>({value:n.id,label:n.name}))})}var c;function l(){return(l=n((()=>{a(),c=i()})))()}var u=r({CustomValue:()=>_,Default:()=>m,Disabled:()=>b,Groups:()=>g,Invalid:()=>v,ReadOnly:()=>y,Required:()=>h,__namedExportsOrder:()=>x,default:()=>f}),d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=n((()=>{a(),l(),d=i(),f={title:`Inputs/ComboBox`,component:e},p=[`Lisbon`,`London`,`Taipei`,`Toronto`,`Porto`].map(n=>({id:n.toLowerCase(),name:n})),m={render:()=>d.jsx(s,{cities:p})},h={render:()=>d.jsx(o,{onSubmit:n=>n.preventDefault(),actions:d.jsx(t,{type:`submit`,children:`Send`}),children:d.jsx(s,{isRequired:!0,cities:p})})},g={render:()=>d.jsx(e,{label:`City`,options:[{title:`Europe`,options:[{value:`lisbon`,label:`Lisbon`},{value:`porto`,label:`Porto`}]},{title:`Asia`,options:[{value:`taipei`,label:`Taipei`}]}]})},_={render:()=>d.jsx(e,{label:`City`,allowsCustomValue:!0,description:`Pick one, or type your own.`,options:[{value:`lisbon`,label:`Lisbon`},{value:`taipei`,label:`Taipei`},{value:`toronto`,label:`Toronto`}]})},v={render:()=>d.jsx(e,{label:`City`,isInvalid:!0,defaultValue:`taipei`,errorMessage:`We don't deliver to Taipei yet. Pick another city.`,options:[{value:`lisbon`,label:`Lisbon`},{value:`taipei`,label:`Taipei`},{value:`toronto`,label:`Toronto`}]})},y={render:()=>d.jsx(e,{label:`City`,isReadOnly:!0,defaultValue:`lisbon`,options:[{value:`lisbon`,label:`Lisbon`},{value:`taipei`,label:`Taipei`}]})},b={render:()=>d.jsx(e,{label:`City`,isDisabled:!0,defaultValue:`lisbon`,options:[{value:`lisbon`,label:`Lisbon`},{value:`taipei`,label:`Taipei`},{value:`toronto`,label:`Toronto`}]})},x=[`Default`,`Required`,`Groups`,`CustomValue`,`Invalid`,`ReadOnly`,`Disabled`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ render: () => <CityField cities={cities} /> }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Form onSubmit={(event) => event.preventDefault()} actions={<Button type="submit">Send</Button>}>
      <CityField isRequired cities={cities} />
    </Form>
  ),
}`,...h.parameters?.docs?.source},description:{story:`Submitted empty: the browser's message shows in our style.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ComboBox
      label="City"
      options={[
        {
          title: "Europe",
          options: [
            { value: "lisbon", label: "Lisbon" },
            { value: "porto", label: "Porto" },
          ],
        },
        { title: "Asia", options: [{ value: "taipei", label: "Taipei" }] },
      ]}
    />
  ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ComboBox
      label="City"
      allowsCustomValue
      description="Pick one, or type your own."
      options={[
        { value: "lisbon", label: "Lisbon" },
        { value: "taipei", label: "Taipei" },
        { value: "toronto", label: "Toronto" },
      ]}
    />
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ComboBox
      label="City"
      isInvalid
      defaultValue="taipei"
      errorMessage="We don't deliver to Taipei yet. Pick another city."
      options={[
        { value: "lisbon", label: "Lisbon" },
        { value: "taipei", label: "Taipei" },
        { value: "toronto", label: "Toronto" },
      ]}
    />
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ComboBox
      label="City"
      isReadOnly
      defaultValue="lisbon"
      options={[
        { value: "lisbon", label: "Lisbon" },
        { value: "taipei", label: "Taipei" },
      ]}
    />
  ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ComboBox
      label="City"
      isDisabled
      defaultValue="lisbon"
      options={[
        { value: "lisbon", label: "Lisbon" },
        { value: "taipei", label: "Taipei" },
        { value: "toronto", label: "Toronto" },
      ]}
    />
  ),
}`,...b.parameters?.docs?.source}}}})))()}export{S as n,u as t};