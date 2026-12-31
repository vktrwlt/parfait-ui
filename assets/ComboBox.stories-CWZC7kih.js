import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Kn as c,Xr as e,ot as r}from"./iframe-PVF-oZyb.js";import{n as i,o,s}from"./playground-BTf9xbni.js";import{n as a,t}from"./grouped-BMvVb_cG.js";import{n as l,t as u}from"./ComboBox.doc.stories-Dy4H0tcp.js";var d,f,p,m,h,g;function _(){return(_=n((()=>{r(),i(),a(),l(),d=e(),f={title:`Inputs/ComboBox`,component:c},p=o(`ComboBox`,{args:{label:`City`,description:`Where the team meets.`,errorMessage:`Choose a city from the list.`,value:`lisbon`,options:[{value:`lisbon`,label:`Lisbon`},{value:`london`,label:`London`},{value:`toronto`,label:`Toronto`}]},choices:{value:s(`lisbon`,`london`,`toronto`)},off:{inputValue:`it follows what you type.`,defaultInputValue:"the option in `value` sets the text."},tries:{allowsCustomValue:`type a city that isn't in the list, then leave the box.`,menuTrigger:`press or type in the box.`,emptyMessage:`type something that matches nothing.`},render:({value:n,...e})=>d.jsx(c,{...e,value:n??null})}),m=t(u,`ComboBox`,`Options`),h=t(u,`ComboBox`,`State`),g=[`Playground`,`Options`,`State`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`playground("ComboBox", {
  args: {
    label: "City",
    description: "Where the team meets.",
    errorMessage: "Choose a city from the list.",
    value: "lisbon",
    options: [
      { value: "lisbon", label: "Lisbon" },
      { value: "london", label: "London" },
      { value: "toronto", label: "Toronto" },
    ],
  },
  choices: { value: same("lisbon", "london", "toronto") },
  off: { inputValue: "it follows what you type.", defaultInputValue: "the option in \`value\` sets the text." },
  tries: {
    allowsCustomValue: "type a city that isn't in the list, then leave the box.",
    menuTrigger: "press or type in the box.",
    emptyMessage: "type something that matches nothing.",
  },
  render: ({ value, ...props }) => <ComboBox {...props} value={value ?? null} />,
})`,...p.parameters?.docs?.source},description:{story:`Every prop, with a control.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`grouped(doc, "ComboBox", "Options")`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`grouped(doc, "ComboBox", "State")`,...h.parameters?.docs?.source}}}})))()}_();export{m as Options,p as Playground,h as State,g as __namedExportsOrder,f as default};