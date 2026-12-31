import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Nr as e,Nt as t,Ut as i,Xr as a,ot as o,vi as s,xr as c}from"./iframe-PVF-oZyb.js";function l(n){let[r,a]=u.useState(!1);return d.jsxs(d.Fragment,{children:[d.jsxs(e,{appearance:`secondary`,"aria-haspopup":`dialog`,onPress:()=>a(!0),children:[`Search `,d.jsx(i,{children:`Ctrl K`})]}),d.jsx(t.Dialog,{"aria-label":`Commands`,placeholder:`Search commands`,shortcut:`k`,isOpen:r,onOpenChange:a,items:[{title:`Go to`,items:[{label:`Projects`,onAction:()=>n.onRun(`projects`)},{label:`People`,onAction:()=>n.onRun(`people`)}]},{title:`Do`,items:[{label:`New project`,textValue:`New project create add`,shortcut:`Ctrl+N`,onAction:()=>n.onRun(`new`)},{label:`Invite someone`,onAction:()=>n.onRun(`invite`)}]}]})]})}var u,d;function f(){return(f=n((()=>{o(),u=s(),d=a()})))()}function p(n){return m.jsx(c,{padding:0,maxWidth:`sm`,children:m.jsx(t,{"aria-label":`Quick actions`,placeholder:`What do you want to do?`,items:[{label:`Upload a file`,onAction:()=>n.onRun(`upload`)},{label:`Invite someone`,onAction:()=>n.onRun(`invite`)},{label:`Export everything`,onAction:()=>n.onRun(`export`)}]})})}var m;function h(){return(h=n((()=>{o(),m=a()})))()}var g=r({Deleting:()=>C,InDialog:()=>y,Inline:()=>b,PickOne:()=>x,PickSeveral:()=>S,__namedExportsOrder:()=>w,default:()=>v}),_,v,y,b,x,S,C,w;function T(){return(T=n((()=>{o(),f(),h(),_=a(),v={title:`Navigation/Command`,component:t},y={render:()=>_.jsx(l,{onRun:()=>{}})},b={render:()=>_.jsx(p,{onRun:()=>{}})},x={render:()=>_.jsx(c,{padding:0,maxWidth:`sm`,children:_.jsx(t,{"aria-label":`Theme`,items:[{title:`Theme`,selectionMode:`single`,defaultValue:[`light`],items:[{label:`Light`,value:`light`},{label:`Dark`,value:`dark`}]}]})})},S={render:()=>_.jsx(c,{padding:0,maxWidth:`sm`,children:_.jsx(t,{"aria-label":`Columns`,items:[{title:`Columns`,selectionMode:`multiple`,defaultValue:[`owner`],items:[{label:`Owner`,value:`owner`},{label:`Size`,value:`size`}]}]})})},C={render:()=>_.jsx(c,{padding:0,maxWidth:`sm`,children:_.jsx(t,{"aria-label":`Project actions`,items:[{label:`Rename`,shortcut:`Ctrl+R`},{label:`Delete project`,tone:`danger`}]})})},w=[`InDialog`,`Inline`,`PickOne`,`PickSeveral`,`Deleting`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ render: () => <CommandButton onRun={() => {}} /> }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ render: () => <QuickActions onRun={() => {}} /> }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Card padding={0} maxWidth="sm">
      <Command
        aria-label="Theme"
        items={[
          {
            title: "Theme",
            selectionMode: "single",
            defaultValue: ["light"],
            items: [
              { label: "Light", value: "light" },
              { label: "Dark", value: "dark" },
            ],
          },
        ]}
      />
    </Card>
  ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Card padding={0} maxWidth="sm">
      <Command
        aria-label="Columns"
        items={[
          {
            title: "Columns",
            selectionMode: "multiple",
            defaultValue: ["owner"],
            items: [
              { label: "Owner", value: "owner" },
              { label: "Size", value: "size" },
            ],
          },
        ]}
      />
    </Card>
  ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Card padding={0} maxWidth="sm">
      <Command
        aria-label="Project actions"
        items={[
          { label: "Rename", shortcut: "Ctrl+R" },
          { label: "Delete project", tone: "danger" },
        ]}
      />
    </Card>
  ),
}`,...C.parameters?.docs?.source}}}})))()}export{T as n,g as t};