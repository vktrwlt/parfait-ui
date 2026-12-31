import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Xr as c,bn as e,ot as r}from"./iframe-PVF-oZyb.js";import{n as i,o,s}from"./playground-BTf9xbni.js";import{n as a,t}from"./grouped-BMvVb_cG.js";import{n as l,t as u}from"./Tabs.doc.stories-CLyvZ58C.js";var d,f,p,m,h,g;function _(){return(_=n((()=>{r(),i(),a(),l(),d=c(),f={title:`Navigation/Tabs`,component:e,parameters:{layout:`padded`}},p=o(`Tabs`,{args:{"aria-label":`Project`,value:`overview`,items:[{value:`overview`,label:`Overview`,content:`What changed since yesterday.`},{value:`people`,label:`People`,content:`Ana and Bo work on this.`},{value:`files`,label:`Files`,content:`Twelve files.`,isDisabled:!0}]},choices:{value:s(`overview`,`people`)},tries:{keyboardActivation:`press a tab, then an arrow key.`,shouldFocusWrap:`press the last tab, then the right arrow.`},render:({value:n=`overview`,...c})=>d.jsx(e,{...c,value:n})}),m=t(u,`Tabs`,`Length`),h=t(u,`Tabs`,`State`),g=[`Playground`,`Length`,`State`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`playground("Tabs", {
  args: {
    "aria-label": "Project",
    value: "overview",
    items: [
      { value: "overview", label: "Overview", content: "What changed since yesterday." },
      { value: "people", label: "People", content: "Ana and Bo work on this." },
      { value: "files", label: "Files", content: "Twelve files.", isDisabled: true },
    ],
  },
  choices: { value: same("overview", "people") },
  tries: { keyboardActivation: "press a tab, then an arrow key.", shouldFocusWrap: "press the last tab, then the right arrow." },
  render: ({ value = "overview", ...props }) => <Tabs {...props} value={value} />,
})`,...p.parameters?.docs?.source},description:{story:`Every prop, with a control.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`grouped(doc, "Tabs", "Length")`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`grouped(doc, "Tabs", "State")`,...h.parameters?.docs?.source}}}})))()}_();export{m as Length,p as Playground,h as State,g as __namedExportsOrder,f as default};