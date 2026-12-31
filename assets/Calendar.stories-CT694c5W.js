import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Bn as i,Xr as e,ot as r}from"./iframe-PVF-oZyb.js";import{c,n as a,o}from"./playground-BTf9xbni.js";import{n as s,t}from"./grouped-BMvVb_cG.js";import{n as l,t as u}from"./Calendar.doc.stories-D5mDAIqh.js";var d,f,p,m,h,g;function _(){return(_=n((()=>{r(),a(),s(),l(),d=e(),f={title:`Inputs/Calendar`,component:i},p=o(`Calendar`,{args:{"aria-label":`Day of the visit`,value:`2026-12-17`,isDateUnavailable:`Not set`},choices:{isDateUnavailable:{"Closed at Christmas":n=>n.endsWith(`12-25`)||n.endsWith(`12-26`)}},render:({value:n,minValue:e,maxValue:r,...a})=>{let o={minValue:c(e),maxValue:c(r)},s=c(n)??n?.start??`2026-12-17`;return a.isRange?d.jsx(i,{"aria-label":`Dates`,...a,...o,isRange:!0,value:n?.start?n:{start:s,end:s}},`range`):d.jsx(i,{"aria-label":`Day`,...a,...o,isRange:!1,value:s},`day`)}}),m=t(u,`Calendar`,`Selection`),h=t(u,`Calendar`,`State`),g=[`Playground`,`Selection`,`State`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`playground("Calendar", {
  args: { "aria-label": "Day of the visit", value: "2026-12-17", isDateUnavailable: "Not set" },
  choices: { isDateUnavailable: { "Closed at Christmas": (date: string) => date.endsWith("12-25") || date.endsWith("12-26") } },
  render: ({ value, minValue, maxValue, ...props }) => {
    const limits = { minValue: wholeDate(minValue), maxValue: wholeDate(maxValue) };
    const day = wholeDate(value) ?? value?.start ?? "2026-12-17";
    return props.isRange ? (
      <Calendar key="range" aria-label="Dates" {...props} {...limits} isRange value={value?.start ? value : { start: day, end: day }} />
    ) : (
      <Calendar key="day" aria-label="Day" {...props} {...limits} isRange={false} value={day} />
    );
  },
})`,...p.parameters?.docs?.source},description:{story:`Every prop, with a control.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`grouped(doc, "Calendar", "Selection")`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`grouped(doc, "Calendar", "State")`,...h.parameters?.docs?.source}}}})))()}_();export{p as Playground,m as Selection,h as State,g as __namedExportsOrder,f as default};