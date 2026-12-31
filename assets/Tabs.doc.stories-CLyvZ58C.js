import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Xr as e,bn as t,ot as i,yr as a}from"./iframe-PVF-oZyb.js";function o(){return s.jsx(t,{"aria-label":`Project`,defaultValue:`overview`,items:[{value:`overview`,label:`Overview`,content:s.jsx(a,{children:`Moves the booking pages to the new design.`})},{value:`people`,label:`People`,content:s.jsx(a,{children:`Ana and Bo work on this.`})},{value:`billing`,label:`Billing`,content:s.jsx(a,{children:`Paid until March.`})},{value:`history`,label:`History`,isDisabled:!0,content:s.jsx(a,{children:`Nothing yet.`})}]})}var s;function c(){return(c=n((()=>{i(),s=e()})))()}var l=r({Default:()=>f,DisabledTab:()=>m,Many:()=>p,__namedExportsOrder:()=>h,default:()=>d}),u,d,f,p,m,h;function g(){return(g=n((()=>{i(),c(),u=e(),d={title:`Navigation/Tabs`,component:t,parameters:{layout:`padded`}},f={render:()=>u.jsx(o,{})},p={render:()=>u.jsx(t,{"aria-label":`Months`,style:{width:320,maxWidth:`100%`},items:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`].map(n=>({value:n,label:n,content:`What happened in ${n}.`}))})},m={render:()=>u.jsx(t,{"aria-label":`Project`,items:[{value:`plan`,label:`Plan`,content:`Starts in January.`},{value:`files`,label:`Files`,content:`Three files.`},{value:`history`,label:`History`,isDisabled:!0,content:`Nothing yet.`}]})},h=[`Default`,`Many`,`DisabledTab`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{ render: () => <ProjectTabs /> }`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => {
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September"];
    return (
      <Tabs
        aria-label="Months"
        style={{ width: 320, maxWidth: "100%" }}
        items={months.map((month) => ({ value: month, label: month, content: \`What happened in \${month}.\` }))}
      />
    );
  },
}`,...p.parameters?.docs?.source},description:{story:`Too many to fit: the row scrolls, with arrows.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Tabs
      aria-label="Project"
      items={[
        { value: "plan", label: "Plan", content: "Starts in January." },
        { value: "files", label: "Files", content: "Three files." },
        { value: "history", label: "History", isDisabled: true, content: "Nothing yet." },
      ]}
    />
  ),
}`,...m.parameters?.docs?.source}}}})))()}export{g as n,l as t};