import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as i,Xr as e,ot as r}from"./iframe-PVF-oZyb.js";import{c,n as a,o}from"./playground-BTf9xbni.js";import{n as s,t}from"./grouped-BMvVb_cG.js";import{n as l,t as u}from"./DatePicker.doc.stories-z35MfXte.js";var d,f,p,m,h,g;function _(){return(_=n((()=>{r(),a(),s(),l(),d=e(),f={title:`Inputs/DatePicker`,component:i},p=o(`DatePicker`,{args:{label:`Due date`,description:`Weekends count too.`,errorMessage:`Choose a day that is free.`,value:`2026-12-24`,isDateUnavailable:`Not set`},choices:{isDateUnavailable:{"Closed at Christmas":n=>n.endsWith(`12-25`)||n.endsWith(`12-26`)}},needs:{isDateUnavailable:{isOpen:!0},firstDayOfWeek:{isOpen:!0},minValue:{isOpen:!0},maxValue:{isOpen:!0},startName:{isRange:!0},endName:{isRange:!0}},render:({value:n,minValue:e,maxValue:r,name:a,startName:o,endName:s,...t})=>{let l={minValue:c(e),maxValue:c(r)},u=c(n)??null;return t.isRange?d.jsx(i,{...t,...l,isRange:!0,startName:o,endName:s,value:n?.start?n:u&&{start:u,end:u}},`range`):d.jsx(i,{...t,...l,isRange:!1,name:a,value:u??n?.start??null},`day`)}}),m=t(u,`DatePicker`,`Selection`),h=t(u,`DatePicker`,`State`),g=[`Playground`,`Selection`,`State`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`playground("DatePicker", {
  args: {
    label: "Due date",
    description: "Weekends count too.",
    errorMessage: "Choose a day that is free.",
    value: "2026-12-24",
    isDateUnavailable: "Not set",
  },
  choices: { isDateUnavailable: { "Closed at Christmas": (date: string) => date.endsWith("12-25") || date.endsWith("12-26") } },
  needs: {
    isDateUnavailable: { isOpen: true },
    firstDayOfWeek: { isOpen: true },
    minValue: { isOpen: true },
    maxValue: { isOpen: true },
    startName: { isRange: true },
    endName: { isRange: true },
  },
  render: ({ value, minValue, maxValue, name, startName, endName, ...props }) => {
    const limits = { minValue: wholeDate(minValue), maxValue: wholeDate(maxValue) };
    const day = wholeDate(value) ?? null;
    return props.isRange ? (
      <DatePicker
        key="range"
        {...props}
        {...limits}
        isRange
        startName={startName}
        endName={endName}
        value={value?.start ? value : day && { start: day, end: day }}
      />
    ) : (
      <DatePicker key="day" {...props} {...limits} isRange={false} name={name} value={day ?? value?.start ?? null} />
    );
  },
})`,...p.parameters?.docs?.source},description:{story:`Every prop, with a control.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`grouped(doc, "DatePicker", "Selection")`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`grouped(doc, "DatePicker", "State")`,...h.parameters?.docs?.source}}}})))()}_();export{p as Playground,m as Selection,h as State,g as __namedExportsOrder,f as default};