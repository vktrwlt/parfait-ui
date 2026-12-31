import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Nr as c,Xr as e,ot as r,tr as i}from"./iframe-PVF-oZyb.js";import{n as a,o}from"./playground-BTf9xbni.js";import{n as s,t}from"./grouped-BMvVb_cG.js";import{n as l,t as u}from"./Menu.doc.stories-CpJFazKW.js";var d,f,p,m,h,g,_,v,y;function b(){return(b=n((()=>{r(),a(),s(),l(),d=e(),f={title:`Navigation/Menu`,component:i},p=o(`Menu`,{args:{shouldCloseOnSelect:!0,shouldFocusWrap:!0,"aria-label":`Actions`,items:[{label:`Rename`,shortcut:`F2`},{label:`Move`,isDisabled:!0},{label:`Share`,items:[{label:`Copy link`}]},`separator`,{label:`Delete`,tone:`danger`}]},off:{autoFocus:`a menu that a button opens always takes the focus.`,trigger:"it takes a `Button`."},needs:{"*":{isOpen:!0}},tries:{shouldCloseOnSelect:`open it, then pick something.`,shouldFocusWrap:`open it, then press the up arrow.`},render:n=>d.jsx(i,{trigger:d.jsx(c,{appearance:`secondary`,children:`Actions`}),...n})}),m=t(u,`Menu`,`Tone`),h=t(u,`Menu`,`Selection`),g=t(u,`Menu`,`Content`),_=t(u,`Menu`,`Trigger`),v=t(u,`Menu`,`State`),y=[`Playground`,`Tone`,`Selection`,`Content`,`Trigger`,`State`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`playground("Menu", {
  args: {
    shouldCloseOnSelect: true,
    shouldFocusWrap: true,
    "aria-label": "Actions",
    items: [
      { label: "Rename", shortcut: "F2" },
      { label: "Move", isDisabled: true },
      { label: "Share", items: [{ label: "Copy link" }] },
      "separator",
      { label: "Delete", tone: "danger" },
    ],
  },
  off: { autoFocus: "a menu that a button opens always takes the focus.", trigger: "it takes a \`Button\`." },
  needs: { "*": { isOpen: true } },
  tries: { shouldCloseOnSelect: "open it, then pick something.", shouldFocusWrap: "open it, then press the up arrow." },
  render: (props) => <Menu trigger={<Button appearance="secondary">Actions</Button>} {...props} />,
})`,...p.parameters?.docs?.source},description:{story:`Every prop, with a control.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`grouped(doc, "Menu", "Tone")`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`grouped(doc, "Menu", "Selection")`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`grouped(doc, "Menu", "Content")`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`grouped(doc, "Menu", "Trigger")`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`grouped(doc, "Menu", "State")`,...v.parameters?.docs?.source}}}})))()}b();export{g as Content,p as Playground,h as Selection,v as State,m as Tone,_ as Trigger,y as __namedExportsOrder,f as default};