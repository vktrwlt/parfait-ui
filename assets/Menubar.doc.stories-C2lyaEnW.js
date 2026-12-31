import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Lt as e,Xr as t,ot as i}from"./iframe-PVF-oZyb.js";function a(n){return o.jsx(e,{"aria-label":`Document`,items:[{label:`File`,items:[{label:`New`},{label:`Save`,shortcut:`Ctrl+S`,onAction:n.onSave},{label:`Export`,items:[{label:`PDF`},{label:`Markdown`}]}]},{label:`Edit`,items:[{label:`Undo`,shortcut:`Ctrl+Z`},{label:`Redo`,shortcut:`Ctrl+Y`,isDisabled:!0}]},{label:`View`,items:[{title:`Panels`,selectionMode:`multiple`,defaultValue:[`outline`],onChange:n.onPanels,items:[{label:`Outline`,value:`outline`},{label:`Comments`,value:`comments`}]}]}]})}var o;function s(){return(s=n((()=>{i(),o=t()})))()}var c=r({Default:()=>d,WithPicks:()=>f,__namedExportsOrder:()=>p,default:()=>u}),l,u,d,f,p;function m(){return(m=n((()=>{i(),s(),l=t(),u={title:`Navigation/Menubar`,component:e},d={render:()=>l.jsx(a,{onSave:()=>{},onPanels:()=>{}})},f={render:()=>l.jsx(e,{"aria-label":`Drawing`,items:[{label:`File`,items:[{label:`Save`,shortcut:`Ctrl+S`}]},{label:`View`,items:[{title:`Show`,selectionMode:`multiple`,defaultValue:[`grid`],items:[{label:`Grid`,value:`grid`},{label:`Rulers`,value:`rulers`}]}]}]})},p=[`Default`,`WithPicks`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{ render: () => <EditorMenus onSave={() => {}} onPanels={() => {}} /> }`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Menubar
      aria-label="Drawing"
      items={[
        { label: "File", items: [{ label: "Save", shortcut: "Ctrl+S" }] },
        {
          label: "View",
          items: [
            {
              title: "Show",
              selectionMode: "multiple",
              defaultValue: ["grid"],
              items: [
                { label: "Grid", value: "grid" },
                { label: "Rulers", value: "rulers" },
              ],
            },
          ],
        },
      ]}
    />
  ),
}`,...f.parameters?.docs?.source}}}})))()}export{m as n,c as t};