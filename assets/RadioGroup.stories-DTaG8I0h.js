import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Xr as c,ar as e,ot as r}from"./iframe-PVF-oZyb.js";import{n as i,o,s}from"./playground-BTf9xbni.js";import{n as a,t}from"./grouped-BMvVb_cG.js";import{n as l,t as u}from"./RadioGroup.doc.stories-DfM7MQNk.js";var d,f,p,m,h,g;function _(){return(_=n((()=>{r(),i(),a(),l(),d=c(),f={title:`Inputs/RadioGroup`,component:e},p=o(`RadioGroup`,{args:{label:`Plan`,description:`You can switch at any time.`,errorMessage:`Choose a plan.`,value:`team`,options:[{value:`solo`,label:`Solo`,description:`For one person.`},{value:`team`,label:`Team`,description:`Up to 20 people.`}]},choices:{value:s(`solo`,`team`)},starts:[`name`],render:({value:n,...c})=>d.jsx(e,{...c,value:n??null})}),m=t(u,`RadioGroup`,`Options`),h=t(u,`RadioGroup`,`State`),g=[`Playground`,`Options`,`State`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`playground("RadioGroup", {
  args: {
    label: "Plan",
    description: "You can switch at any time.",
    errorMessage: "Choose a plan.",
    value: "team",
    options: [
      { value: "solo", label: "Solo", description: "For one person." },
      { value: "team", label: "Team", description: "Up to 20 people." },
    ],
  },
  choices: { value: same("solo", "team") },
  starts: ["name"],
  render: ({ value, ...props }) => <RadioGroup {...props} value={value ?? null} />,
})`,...p.parameters?.docs?.source},description:{story:`Every prop, with a control.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`grouped(doc, "RadioGroup", "Options")`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`grouped(doc, "RadioGroup", "State")`,...h.parameters?.docs?.source}}}})))()}_();export{m as Options,p as Playground,h as State,g as __namedExportsOrder,f as default};