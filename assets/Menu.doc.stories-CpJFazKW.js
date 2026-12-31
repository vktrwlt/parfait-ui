import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Lr as e,Nr as t,Tt as i,Xr as a,Yr as o,ot as s,tr as c}from"./iframe-PVF-oZyb.js";function l(n){return u.jsx(c,{trigger:u.jsx(t,{appearance:`secondary`,children:`Actions`}),items:[{label:`Rename`,onAction:n.onRename},{label:`See history`,href:`/projects/1/history`},{label:`Move`,isDisabled:!0},`separator`,{label:`Delete`,tone:`danger`,onAction:n.onDelete}]})}var u;function d(){return(d=n((()=>{s(),u=a()})))()}function f(n){return p.jsx(c,{trigger:p.jsx(t,{appearance:`secondary`,children:`View`}),items:[{title:`Sort by`,selectionMode:`single`,defaultValue:[`name`],onChange:([r])=>r&&n.onSort(r),items:[{label:`Name`,value:`name`},{label:`Last change`,value:`date`}]},{title:`Columns`,selectionMode:`multiple`,defaultValue:[`owner`],onChange:n.onColumns,items:[{label:`Owner`,value:`owner`},{label:`Size`,value:`size`}]},{"aria-label":`More`,items:[{label:`Print`,shortcut:`Ctrl+P`},{label:`Share`,items:[{label:`Copy link`},{label:`Send by email`}]}]}]})}var p;function m(){return(m=n((()=>{s(),p=a()})))()}var h=r({Actions:()=>v,DangerSubmenu:()=>w,DisabledItem:()=>D,Groups:()=>y,PickOne:()=>b,PickSeveral:()=>x,Shortcuts:()=>S,Submenu:()=>C,ThreeDots:()=>E,__namedExportsOrder:()=>O,default:()=>_}),g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=n((()=>{o(),s(),d(),g=a(),m(),_={title:`Navigation/Menu`,component:c},v={render:()=>g.jsx(l,{onRename:()=>{},onDelete:()=>{}})},y={render:()=>g.jsx(f,{onSort:()=>{},onColumns:()=>{}})},b={render:()=>g.jsx(c,{trigger:g.jsx(t,{appearance:`secondary`,children:`Sort`}),items:[{title:`Sort by`,selectionMode:`single`,defaultValue:[`name`],items:[{label:`Name`,value:`name`},{label:`Last change`,value:`date`}]}]})},x={render:()=>g.jsx(c,{trigger:g.jsx(t,{appearance:`secondary`,children:`Columns`}),items:[{title:`Show`,selectionMode:`multiple`,defaultValue:[`owner`],items:[{label:`Owner`,value:`owner`},{label:`Size`,value:`size`}]}]})},S={render:()=>g.jsx(c,{trigger:g.jsx(t,{appearance:`secondary`,children:`Edit`}),items:[{label:`Copy`,shortcut:`Ctrl+C`},{label:`Paste`,shortcut:`Ctrl+V`}]})},C={render:()=>g.jsx(c,{trigger:g.jsx(t,{appearance:`secondary`,children:`More`}),items:[{label:`Rename`},{label:`Share`,items:[{label:`Copy link`},{label:`Send by email`}]}]})},w={render:()=>g.jsx(c,{trigger:g.jsx(t,{appearance:`secondary`,children:`Project`}),items:[{label:`Share`,items:[{label:`Copy link`},{label:`Send by email`}]},`separator`,{label:`Delete`,tone:`danger`,items:[{label:`In 30 days`,tone:`danger`},{label:`Now`,tone:`danger`}]}]})},T=g.jsx(e,{}),E={render:()=>g.jsx(i,{appearance:`outline`,title:`Harbor`,actions:g.jsx(c,{trigger:g.jsx(t,{appearance:`ghost`,"aria-label":`Actions for Harbor`,children:T}),items:[{label:`Rename`},`separator`,{label:`Delete`,tone:`danger`}]}),children:`Changed today`})},D={render:()=>g.jsx(c,{trigger:g.jsx(t,{appearance:`secondary`,children:`Page`}),items:[{label:`Copy`},{label:`Move, once it is saved`,isDisabled:!0}]})},O=[`Actions`,`Groups`,`PickOne`,`PickSeveral`,`Shortcuts`,`Submenu`,`DangerSubmenu`,`ThreeDots`,`DisabledItem`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ render: () => <ProjectMenu onRename={() => {}} onDelete={() => {}} /> }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ render: () => <ViewMenu onSort={() => {}} onColumns={() => {}} /> }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Menu
      trigger={<Button appearance="secondary">Sort</Button>}
      items={[
        {
          title: "Sort by",
          selectionMode: "single",
          defaultValue: ["name"],
          items: [
            { label: "Name", value: "name" },
            { label: "Last change", value: "date" },
          ],
        },
      ]}
    />
  ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Menu
      trigger={<Button appearance="secondary">Columns</Button>}
      items={[
        {
          title: "Show",
          selectionMode: "multiple",
          defaultValue: ["owner"],
          items: [
            { label: "Owner", value: "owner" },
            { label: "Size", value: "size" },
          ],
        },
      ]}
    />
  ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Menu
      trigger={<Button appearance="secondary">Edit</Button>}
      items={[
        { label: "Copy", shortcut: "Ctrl+C" },
        { label: "Paste", shortcut: "Ctrl+V" },
      ]}
    />
  ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Menu
      trigger={<Button appearance="secondary">More</Button>}
      items={[{ label: "Rename" }, { label: "Share", items: [{ label: "Copy link" }, { label: "Send by email" }] }]}
    />
  ),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Menu
      trigger={<Button appearance="secondary">Project</Button>}
      items={[
        { label: "Share", items: [{ label: "Copy link" }, { label: "Send by email" }] },
        "separator",
        {
          label: "Delete",
          tone: "danger",
          items: [
            { label: "In 30 days", tone: "danger" },
            { label: "Now", tone: "danger" },
          ],
        },
      ]}
    />
  ),
}`,...w.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Item
      appearance="outline"
      title="Harbor"
      actions={
        <Menu
          trigger={
            <Button appearance="ghost" aria-label="Actions for Harbor">
              {dots}
            </Button>
          }
          items={[{ label: "Rename" }, "separator", { label: "Delete", tone: "danger" }]}
        />
      }
    >
      Changed today
    </Item>
  ),
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Menu trigger={<Button appearance="secondary">Page</Button>} items={[{ label: "Copy" }, { label: "Move, once it is saved", isDisabled: true }]} />
  ),
}`,...D.parameters?.docs?.source}}}})))()}export{k as n,h as t};