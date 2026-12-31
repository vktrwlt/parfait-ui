import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Xr as c,ot as e,rr as r}from"./iframe-PVF-oZyb.js";import{n as i,o,s}from"./playground-BTf9xbni.js";import{n as a,t}from"./grouped-BMvVb_cG.js";import{n as l,t as u}from"./Select.doc.stories-ng-PoyF_.js";var d,f,p,m,h,g;function _(){return(_=n((()=>{e(),i(),a(),l(),d=c(),f={title:`Inputs/Select`,component:r},p=o(`Select`,{args:{label:`Role`,description:`Decides what they can change.`,errorMessage:`Choose a role.`,value:`editor`,options:[{value:`viewer`,label:`Can view`},{value:`editor`,label:`Can edit`},{value:`owner`,label:`Owner`,isDisabled:!0}]},choices:{value:s(`viewer`,`editor`,`owner`)},needs:{placeholder:{value:`Not set`}},render:({value:n,...c})=>d.jsx(r,{...c,value:n??null})}),m=t(u,`Select`,`Options`),h=t(u,`Select`,`State`),g=[`Playground`,`Options`,`State`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`playground("Select", {
  args: {
    label: "Role",
    description: "Decides what they can change.",
    errorMessage: "Choose a role.",
    value: "editor",
    options: [
      { value: "viewer", label: "Can view" },
      { value: "editor", label: "Can edit" },
      { value: "owner", label: "Owner", isDisabled: true },
    ],
  },
  choices: { value: same("viewer", "editor", "owner") },
  needs: { placeholder: { value: "Not set" } },
  render: ({ value, ...props }) => <Select {...props} value={value ?? null} />,
})`,...p.parameters?.docs?.source},description:{story:`Every prop, with a control.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`grouped(doc, "Select", "Options")`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`grouped(doc, "Select", "State")`,...h.parameters?.docs?.source}}}})))()}_();export{m as Options,p as Playground,h as State,g as __namedExportsOrder,f as default};