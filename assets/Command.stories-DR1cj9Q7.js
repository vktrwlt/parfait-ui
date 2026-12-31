import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Nt as c,Xr as e,ot as r,xr as i}from"./iframe-PVF-oZyb.js";import{n as a,o}from"./playground-BTf9xbni.js";import{n as s,t}from"./grouped-BMvVb_cG.js";import{n as l,t as u}from"./Command.doc.stories-Cbqn443M.js";var d,f,p,m,h,g,_;function v(){return(v=n((()=>{r(),a(),s(),l(),d=e(),f={title:`Navigation/Command`,component:c},p=o(`Command`,{args:{"aria-label":`Quick actions`,placeholder:`What do you want to do?`,items:[{title:`Do`,items:[{label:`Upload a file`,shortcut:`Ctrl+U`},{label:`Invite someone`},{label:`Delete everything`,tone:`danger`}]}]},tries:{emptyMessage:`type something that matches nothing.`},render:n=>d.jsx(i,{padding:0,maxWidth:`sm`,children:d.jsx(c,{"aria-label":`Quick actions`,...n})})}),m=t(u,`Command`,`Place`),h=t(u,`Command`,`Selection`),g=t(u,`Command`,`Tone`),_=[`Playground`,`Place`,`Selection`,`Tone`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`playground("Command", {
  args: {
    "aria-label": "Quick actions",
    placeholder: "What do you want to do?",
    items: [
      { title: "Do", items: [{ label: "Upload a file", shortcut: "Ctrl+U" }, { label: "Invite someone" }, { label: "Delete everything", tone: "danger" }] },
    ],
  },
  tries: { emptyMessage: "type something that matches nothing." },
  render: (props) => (
    <Card padding={0} maxWidth="sm">
      <Command aria-label="Quick actions" {...props} />
    </Card>
  ),
})`,...p.parameters?.docs?.source},description:{story:`Every prop, with a control.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`grouped(doc, "Command", "Place")`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`grouped(doc, "Command", "Selection")`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`grouped(doc, "Command", "Tone")`,...g.parameters?.docs?.source}}}})))()}v();export{m as Place,p as Playground,h as Selection,g as Tone,_ as __namedExportsOrder,f as default};