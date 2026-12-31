import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Nr as f,Tt as e,Xr as r,ot as i,pr as a,pt as d,sn as s,tr as c,yr as l}from"./iframe-PVF-oZyb.js";import{n as u,o,t}from"./playground-BTf9xbni.js";var p,m,h,g,_,v,y;function b(){return(b=n((()=>{i(),u(),p=r(),m={title:`Navigation/Sidebar`,component:d,parameters:{layout:`fullscreen`}},h=()=>p.jsxs(`svg`,{role:`img`,"aria-label":`Harbor`,viewBox:`0 0 36 36`,style:{display:`block`,width:`100%`},children:[p.jsx(`rect`,{width:`36`,height:`36`,rx:`8`,fill:`var(--parfait-bg-accent)`}),p.jsx(`path`,{d:`M8 15q5-5 10 0t10 0M8 23q5-5 10 0t10 0`,fill:`none`,stroke:`var(--parfait-fg-on-accent)`,strokeWidth:3,strokeLinecap:`round`})]}),g=p.jsx(s,{name:`Ana Silva`,size:`sm`,isDecorative:!0}),_={Person:p.jsx(e,{title:`Ana Silva`,media:g}),"Person's menu":p.jsx(c,{trigger:p.jsxs(f,{appearance:`ghost`,children:[g,` Ana Silva`]}),items:[{label:`Profile`},{label:`Sign out`}]})},v=o(`Sidebar`,{args:{"aria-label":`Main`,header:`Harbor`,footer:`Person`,title:`Inbox`,text:`Four people wrote to you.`,defaultOpen:!0},parts:{text:`Text.children`},choices:{closedHeader:{"Small logo":p.jsx(h,{})},footer:_},needs:{closedHeader:{defaultOpen:!1}},off:{children:`it holds the page.`},render:({text:n,...f})=>p.jsx(d,{"aria-label":`Main`,items:[{title:`Team`,items:[{label:`Inbox`,href:`#inbox`,icon:t.Mail,end:p.jsx(a,{children:`4`}),isCurrent:!0},{label:`Files`,href:`#files`,icon:t.Folder}]}],...f,children:p.jsx(l,{children:n})},String(f.defaultOpen))}),y=[`Playground`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`playground("Sidebar", {
  args: { "aria-label": "Main", header: "Harbor", footer: "Person", title: "Inbox", text: "Four people wrote to you.", defaultOpen: true },
  parts: { text: "Text.children" },
  choices: { closedHeader: { "Small logo": <Logo /> }, footer: footers },
  needs: { closedHeader: { defaultOpen: false } },
  off: { children: "it holds the page." },
  render: ({ text, ...props }) => (
    <Sidebar
      key={String(props.defaultOpen)}
      aria-label="Main"
      items={[
        {
          title: "Team",
          items: [
            { label: "Inbox", href: "#inbox", icon: icons.Mail, end: <Badge>4</Badge>, isCurrent: true },
            { label: "Files", href: "#files", icon: icons.Folder },
          ],
        },
      ]}
      {...props}
    >
      <Text>{text}</Text>
    </Sidebar>
  ),
})`,...v.parameters?.docs?.source},description:{story:`Every prop, with a control.`,...v.parameters?.docs?.description}}}})))()}b();export{v as Playground,y as __namedExportsOrder,m as default};